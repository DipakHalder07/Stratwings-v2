"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { ServiceDetail } from "@/types/service";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { getGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface ServicesSectionProps {
  services: ServiceDetail[];
}

export function ServicesSection({ services }: ServicesSectionProps) {
  const sectionRef = React.useRef<HTMLElement>(null);
  const [activeSlug, setActiveSlug] = React.useState<string>(services[0]?.slug ?? "");

  React.useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-service-row]", {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.055,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} className="border-b border-line bg-surface py-18 md:py-24">
      <div className="container-editorial">
        <SectionHeading
          eyebrow="Capabilities & Solutions"
          title="Eight growth disciplines. One integrated squad."
          description="Hover or select any capability below to inspect deliverables, outcomes, and how each service plugs into your funnel."
          action={
            <Button asChild variant="outline" size="md">
              <Link href="/services">
                <span>All Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          }
          className="mb-10"
        />

        {/* Hairline-divided Schbang-inspired editorial hover-expand rows */}
        <div className="border-t border-line">
          {services.map((service) => {
            const isOpen = activeSlug === service.slug;

            return (
              <div
                key={service.slug}
                data-service-row
                onMouseEnter={() => setActiveSlug(service.slug)}
                className={cn(
                  "border-b border-line transition-colors duration-300",
                  isOpen ? "bg-canvas/80" : "bg-transparent hover:bg-canvas/40"
                )}
              >
                <div className="flex items-center justify-between gap-4 py-5 sm:py-6 md:px-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setActiveSlug((prev) => (prev === service.slug ? "" : service.slug))
                    }
                    className="group flex min-w-0 flex-1 items-baseline gap-4 text-left sm:gap-7 cursor-pointer"
                  >
                    <span
                      className={cn(
                        "font-display text-xs font-bold tabular-nums transition-colors sm:text-sm",
                        isOpen ? "text-accent-ink" : "text-ink-muted"
                      )}
                    >
                      {service.index}
                    </span>

                    <span
                      className={cn(
                        "font-display text-xl font-bold tracking-tight transition-all duration-300 sm:text-2xl lg:text-[1.95rem]",
                        isOpen
                          ? "translate-x-1 text-ink"
                          : "text-ink/50 group-hover:translate-x-1 group-hover:text-ink"
                      )}
                    >
                      {service.title}
                    </span>
                  </button>

                  <Link
                    href={`/services/${service.slug}`}
                    aria-label={`Explore ${service.title}`}
                    className={cn(
                      "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 sm:h-11 sm:w-11",
                      isOpen
                        ? "border-ink bg-ink text-on-dark"
                        : "border-line bg-surface text-ink-secondary hover:border-ink hover:text-ink"
                    )}
                  >
                    <ArrowRight
                      className={cn(
                        "h-4 w-4 transition-transform duration-300",
                        isOpen && "translate-x-0.5"
                      )}
                      aria-hidden="true"
                    />
                  </Link>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-5 pb-6 md:grid-cols-12 md:px-4 md:pl-14">
                        <div className="md:col-span-7">
                          <p className="text-[15px] leading-relaxed text-ink-secondary">
                            {service.shortSummary}
                          </p>
                          <div className="mt-3.5 flex flex-wrap gap-2">
                            {service.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-col justify-between gap-3 md:col-span-5 md:items-end md:text-right">
                          <p className="text-xs font-medium text-ink-muted">
                            {service.startingPriceLabel}
                          </p>
                          <Link
                            href={`/services/${service.slug}`}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline"
                          >
                            <span>View deliverables, process &amp; FAQs</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
