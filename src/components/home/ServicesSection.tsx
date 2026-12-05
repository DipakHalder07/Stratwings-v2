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
    <section ref={sectionRef} className="bg-white py-16 md:py-24">
      <div className="container-editorial">
        <SectionHeading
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

        {/* Hairline-divided editorial interactive capability accordion */}
        <div className="divide-y divide-line border-y border-line">
          {services.map((service) => {
            const isOpen = activeSlug === service.slug;

            return (
              <div
                key={service.slug}
                data-service-row
                onMouseEnter={() => setActiveSlug(service.slug)}
                className={cn(
                  isOpen ? "bg-canvas/70" : "bg-transparent hover:bg-canvas/35"
                )}
              >
                <div className="flex items-center justify-between gap-4 py-5 sm:py-6 md:px-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setActiveSlug((prev) => (prev === service.slug ? "" : service.slug))
                    }
                    className="flex min-w-0 flex-1 items-baseline gap-4 text-left sm:gap-7 cursor-pointer"
                  >
                    <span
                      className={cn(
                        "inline-flex items-center gap-2 font-display text-xs font-bold tabular-nums sm:text-sm",
                        isOpen ? "text-accent-ink" : "text-ink-muted"
                      )}
                    >
                      {service.index}
                    </span>

                    <span
                      className={cn(
                        "font-display text-xl font-bold tracking-tight sm:text-2xl lg:text-[1.95rem]",
                        isOpen
                          ? "text-ink"
                          : "text-ink/45 hover:text-ink"
                      )}
                    >
                      {service.title}
                    </span>
                  </button>

                  <Link
                    href={`/services/${service.slug}`}
                    aria-label={`Explore ${service.title}`}
                    className={cn(
                      "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border sm:h-11 sm:w-11",
                      isOpen
                        ? "border-ink bg-ink text-white"
                        : "border-line bg-transparent text-ink-secondary hover:border-ink hover:text-ink"
                    )}
                  >
                    <ArrowRight
                      className="h-4 w-4"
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
                      <div className="flex flex-col justify-between gap-4 pb-6 md:flex-row md:items-end md:px-4 md:pl-14">
                        <p className="max-w-2xl text-[15px] leading-relaxed text-ink-secondary">
                          {service.shortSummary}
                        </p>
                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex shrink-0 items-center gap-1.5 font-display text-sm font-semibold text-accent-ink hover:underline"
                        >
                          <span>Explore service</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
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
