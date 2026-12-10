"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { getAllNutshellEditions } from "@data/nutshell";
import type { ClientCaseStudy } from "@/types/client";
import type { MonthlyUpdate } from "@/types/monthly";
import type { ServiceDetail } from "@/types/service";
import { NutshellEditionArtwork } from "@/components/monthly/NutshellEditionArtwork";
import { getGsap } from "@/lib/gsap";

export type DesktopMenuKey = "solutions" | "about" | "resources" | null;

interface MegaMenuProps {
  activeMenu: DesktopMenuKey;
  services: ServiceDetail[];
  featuredClients: ClientCaseStudy[];
  latestMonthly: MonthlyUpdate;
  monthlyUpdates?: MonthlyUpdate[];
  onClose: () => void;
}

const SOLUTION_LINKS = [
  { title: "Brand Solutions", href: "/services/social-media-marketing" },
  { title: "Tech Solutions", href: "/services/website-design-development" },
  { title: "Media Solutions", href: "/services/paid-ads-ppc" },
];

const ABOUT_LINKS = [
  { label: "How We Work", href: "/about" },
  { label: "Our Culture", href: "/culture" },
  { label: "All Services", href: "/services" },
  { label: "Meet The Team", href: "/team" },
  { label: "Pricing & Calculator", href: "/pricing" },
  { label: "Contact & Studios", href: "/contact" },
];

const RESOURCE_LINKS = [
  { label: "Blog", href: "/journal" },
  { label: "Month In A Nutshell", href: "/month-in-a-nutshell", liveDot: true },
  { label: "Free Brand Audit", href: "/audit" },
];

export function MegaMenu({
  activeMenu,
  featuredClients,
  latestMonthly: _latestMonthly,
  monthlyUpdates: _monthlyUpdates = [],
  onClose,
}: MegaMenuProps) {
  void _latestMonthly;
  void _monthlyUpdates;
  const panelRef = React.useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const showcasePair = featuredClients.slice(0, 2);
  const editionsPair = getAllNutshellEditions().slice(0, 2);

  // Crisp editorial stagger on panel open/switch
  React.useEffect(() => {
    if (!activeMenu || !panelRef.current) return;
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-mega-item]", {
          y: 8,
          opacity: 0,
          duration: 0.32,
          stagger: 0.035,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }, panelRef);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [activeMenu]);

  return (
    <AnimatePresence>
      {activeMenu ? (
        <motion.div
          ref={panelRef}
          id="header-mega-panel"
          role="region"
          aria-label={`${activeMenu} menu`}
          initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 top-full z-40 hidden border-b border-line bg-white lg:block"
        >
          {/* Exact Schbang alignment: px-[72px], pt-4 (16px), pb-10 (40px), left column w-[288px] + gap-8 */}
          <div className="mx-auto w-full px-6 pt-4 pb-10 lg:px-[72px]">
            {/* 1. SOLUTIONS PANEL */}
            {activeMenu === "solutions" ? (
              <div className="flex items-start gap-8">
                <div className="w-[288px] shrink-0 space-y-1">
                  {SOLUTION_LINKS.map((item) => (
                    <div key={item.href} data-mega-item>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="flex h-9 items-center font-display text-[20px] font-semibold tracking-[-0.015em] text-black hover:text-black/65"
                      >
                        {item.title}
                      </Link>
                    </div>
                  ))}
                </div>

                <div className="grid flex-1 grid-cols-2 gap-5">
                  {showcasePair.map((client) => (
                    <Link
                      key={client.slug}
                      data-mega-item
                      href={`/work/${client.slug}`}
                      onClick={onClose}
                      className="block"
                    >
                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-dark">
                        <Image
                          src={client.coverImage.src}
                          alt=""
                          width={client.coverImage.width}
                          height={client.coverImage.height}
                          loading="eager"
                          sizes="480px"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <p className="mt-2 text-[15px] font-normal leading-snug text-[#333333]">
                        {client.headlineResult}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}

            {/* 2. ABOUT PANEL */}
            {activeMenu === "about" ? (
              <div className="flex items-start gap-8">
                <div className="w-[288px] shrink-0 space-y-1">
                  {ABOUT_LINKS.map((item) => (
                    <div key={item.href} data-mega-item>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="flex h-9 items-center font-display text-[20px] font-semibold tracking-[-0.015em] text-black hover:text-black/65"
                      >
                        {item.label}
                      </Link>
                    </div>
                  ))}
                </div>

                <div className="grid flex-1 grid-cols-2 gap-5">
                  <Link
                    data-mega-item
                    href="/team"
                    onClick={onClose}
                    className="block"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-subtle">
                      <Image
                        src="/images/team/stratwings-team-group.jpg"
                        alt="The Stratwings team gathered together at our studio"
                        width={728}
                        height={570}
                        loading="eager"
                        sizes="480px"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <p className="mt-2 text-[15px] font-normal leading-snug text-[#333333]">
                      Meet the people behind Stratwings across Siliguri &amp; Bangalore
                    </p>
                  </Link>

                  <Link
                    data-mega-item
                    href="/culture"
                    onClick={onClose}
                    className="block"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-subtle">
                      <Image
                        src="/images/careers/careers-studio-daylight.jpg"
                        alt="Stratwings team collaborating in our sunlit studio"
                        width={1376}
                        height={768}
                        loading="eager"
                        sizes="480px"
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <p className="mt-2 text-[15px] font-normal leading-snug text-[#333333]">
                      Life at Stratwings: studio culture, sprints &amp; open roles
                    </p>
                  </Link>
                </div>
              </div>
            ) : null}

            {/* 3. RESOURCES PANEL */}
            {activeMenu === "resources" ? (
              <div className="flex items-start gap-8">
                <div className="w-[288px] shrink-0 space-y-1">
                  {RESOURCE_LINKS.map((item) => (
                    <div key={item.href} data-mega-item>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="inline-flex h-9 items-center gap-2.5 font-display text-[20px] font-semibold tracking-[-0.015em] text-black hover:text-black/65"
                      >
                        <span>{item.label}</span>
                        {item.liveDot ? (
                          <span
                            aria-hidden="true"
                            className="inline-block h-2 w-2 rounded-full bg-[#2257EB]"
                          />
                        ) : null}
                      </Link>
                    </div>
                  ))}
                </div>

                <div className="grid flex-1 grid-cols-2 gap-5">
                  {editionsPair.map((edition) => (
                    <Link
                      key={edition.slug}
                      data-mega-item
                      href={`/month-in-a-nutshell/${edition.slug}`}
                      onClick={onClose}
                      className="block"
                    >
                      <div className="relative aspect-video w-full overflow-hidden rounded-xl">
                        <NutshellEditionArtwork
                          theme={edition.theme}
                          editionLabel={edition.editionLabel}
                        />
                      </div>
                      <p className="mt-2 text-[15px] font-normal leading-snug text-[#333333]">
                        {edition.title}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
