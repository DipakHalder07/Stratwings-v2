"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface SolutionPillar {
  index: string;
  slug: string;
  title: string;
  href: string;
  summary: string;
  tags: string[];
}

const SOLUTION_PILLARS: SolutionPillar[] = [
  {
    index: "01",
    slug: "brand-solutions",
    title: "Brand Solutions",
    href: "/services/social-media-marketing",
    summary:
      "We build unmistakable brands through strategic positioning, visual identity, scroll-stopping Reels, and editorial content production engineered to turn attention into loyal audiences and footfall.",
    tags: ["Social Media", "Reels & Video", "Branding & Identity", "Content Production"],
  },
  {
    index: "02",
    slug: "tech-solutions",
    title: "Tech Solutions",
    href: "/services/website-design-development",
    summary:
      "Fast, conversion-first Next.js and Shopify websites, mobile-first UI/UX systems, local & technical SEO, and WhatsApp CRM automation built to load instantly and turn visitors into bookings.",
    tags: ["Next.js & Shopify", "UI/UX Systems", "Local & Technical SEO", "CRM Automation"],
  },
  {
    index: "03",
    slug: "media-solutions",
    title: "Media Solutions",
    href: "/services/paid-ads-ppc",
    summary:
      "Full-funnel Meta and Google performance campaigns backed by clean GA4 tracking, server-side attribution, and continuous creative testing focused on ROAS, qualified leads, and booked tables.",
    tags: ["Meta Ads", "Google PPC", "GA4 & Attribution", "ROAS Scaling"],
  },
];

const ACCORDION_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Interactive 3-pillar expandable row Services section on the homepage:
 * Brand Solutions, Tech Solutions, and Media Solutions.
 */
export function ServicesSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const [activeSlug, setActiveSlug] = React.useState<string | null>(
    SOLUTION_PILLARS[0].slug
  );
  const prefersReducedMotion = useReducedMotion();

  React.useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-service-row]", {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.06,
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

  const toggleRow = (slug: string) => {
    setActiveSlug((prev) => (prev === slug ? null : slug));
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Our Services"
      className="relative z-[1] border-t border-black/10 bg-white py-16 md:py-24"
    >
      <div className="container-editorial">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-[36px] font-bold leading-[1.1] text-ink sm:text-[42px] lg:text-[46.56px]">
            What we do
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#555555] sm:text-base">
            Integrated brand, technology, and media solutions built to turn attention into
            measurable growth.
          </p>
          <div className="mt-5">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 border-b border-black/50 pb-1 font-display text-sm font-medium text-ink hover:border-black"
            >
              <span>All Services</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <ul
          data-service-list
          className="mt-10 divide-y divide-black/12 border-t border-b border-black/12 md:mt-14"
        >
          {SOLUTION_PILLARS.map((pillar) => {
            const isActive = activeSlug === pillar.slug;
            const panelId = `service-panel-${pillar.slug}`;

            return (
              <li key={pillar.slug} data-service-row>
                <div className="flex items-stretch justify-between gap-4 py-7 sm:gap-8 sm:py-9 lg:py-11">
                  {/* Left + Middle clickable accordion column */}
                  <div className="min-w-0 flex-1">
                    <button
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={panelId}
                      onClick={() => toggleRow(pillar.slug)}
                      className="flex w-full items-center gap-5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:gap-10 lg:gap-14 cursor-pointer"
                    >
                      <span
                        className={cn(
                          "w-7 shrink-0 font-display text-sm font-semibold tabular-nums sm:w-9 sm:text-base",
                          isActive ? "text-[#2257EB]" : "text-black/45"
                        )}
                      >
                        {pillar.index}
                      </span>

                      <h3
                        className={cn(
                          "font-display text-[26px] font-bold leading-[1.2] tracking-[-0.02em] sm:text-[34px] lg:text-[40px]",
                          isActive ? "text-ink" : "text-black/40 hover:text-black/70"
                        )}
                      >
                        {pillar.title}
                      </h3>
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive ? (
                        <motion.div
                          id={panelId}
                          key={panelId}
                          initial={
                            prefersReducedMotion
                              ? false
                              : { height: 0, opacity: 0 }
                          }
                          animate={{ height: "auto", opacity: 1 }}
                          exit={
                            prefersReducedMotion
                              ? undefined
                              : { height: 0, opacity: 0 }
                          }
                          transition={{ duration: 0.28, ease: ACCORDION_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="pt-4 pl-12 sm:pt-5 sm:pl-[76px] lg:pl-[92px]">
                            <p className="max-w-2xl text-[15px] leading-[1.7] text-[#4B4B55] sm:text-base">
                              {pillar.summary}
                            </p>

                            <ul
                              aria-label={`${pillar.title} capabilities`}
                              className="mt-5 flex flex-wrap items-center gap-2"
                            >
                              {pillar.tags.map((tag) => (
                                <li
                                  key={tag}
                                  className="rounded-full border border-black/15 bg-white px-3.5 py-1 text-xs font-medium text-[#3F3F46]"
                                >
                                  {tag}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>

                  {/* Right Action Column: blue arrow when collapsed -> solid #2257EB circle (↗) when expanded */}
                  <div className="flex shrink-0 items-center">
                    {isActive ? (
                      <Link
                        href={pillar.href}
                        data-cursor-text="View Solution"
                        aria-label={`Explore ${pillar.title}`}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#2257EB] text-white hover:bg-[#1A47CC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:h-14 sm:w-14 lg:h-16 lg:w-16"
                      >
                        <ArrowUpRight className="h-5 w-5 lg:h-6 lg:w-6" aria-hidden="true" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => toggleRow(pillar.slug)}
                        aria-label={`Expand ${pillar.title}`}
                        className="inline-flex h-10 w-10 items-center justify-center text-[#2257EB] hover:text-[#1A47CC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent cursor-pointer"
                      >
                        <ArrowRight className="h-5 w-5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
