"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Flame } from "lucide-react";
import type { ClientCaseStudy } from "@/types/client";
import type { MonthlyUpdate } from "@/types/monthly";
import type { ServiceDetail } from "@/types/service";
import type { ServiceSlug } from "@/types/common";
import { getGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export type DesktopMenuKey = "solutions" | "about" | "resources" | null;

interface MegaMenuProps {
  activeMenu: DesktopMenuKey;
  services: ServiceDetail[];
  featuredClients: ClientCaseStudy[];
  latestMonthly: MonthlyUpdate;
  onClose: () => void;
}

const SOLUTION_PILLARS: Array<{
  id: string;
  title: string;
  slugs: ServiceSlug[];
}> = [
  {
    id: "brand-social",
    title: "Brand & Social Solutions",
    slugs: ["social-media-marketing", "branding-identity", "content-marketing"],
  },
  {
    id: "web-tech",
    title: "Web & Tech Solutions",
    slugs: ["website-design-development", "seo", "analytics-reporting"],
  },
  {
    id: "growth-media",
    title: "Growth & Media Solutions",
    slugs: ["paid-ads-ppc", "email-marketing-automation"],
  },
];

const ABOUT_LINKS = [
  { label: "About Stratwings", href: "/about" },
  { label: "Culture & Life", href: "/culture" },
  { label: "Meet The Team", href: "/team" },
  { label: "Siliguri & Bangalore Studios", href: "/contact#offices" },
  { label: "Client Voices", href: "/#this-month" },
];

const RESOURCE_LINKS = [
  { label: "Journal", href: "/journal" },
  { label: "Month In A Nutshell", href: "/journal/2026-11-month-in-a-nutshell", liveDot: true },
  { label: "Pricing & Calculator", href: "/pricing" },
  { label: "Free Brand Audit", href: "/audit" },
  { label: "FAQs", href: "/faq" },
];

export function MegaMenu({
  activeMenu,
  services,
  featuredClients,
  latestMonthly,
  onClose,
}: MegaMenuProps) {
  const panelRef = React.useRef<HTMLDivElement>(null);
  const [activePillar, setActivePillar] = React.useState<string>("brand-social");

  const serviceMap = React.useMemo(
    () => new Map(services.map((s) => [s.slug, s])),
    [services]
  );

  const showcasePair = featuredClients.slice(0, 2);

  // Subtle GSAP staggered reveal for left links & right feature cards when switching panels
  React.useEffect(() => {
    if (!activeMenu || !panelRef.current) return;
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-mega-item]", {
          y: 10,
          opacity: 0,
          duration: 0.34,
          stagger: 0.04,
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
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 top-full z-40 hidden border-b border-line bg-canvas lg:block"
        >
          <div className="mx-auto w-full px-6 pt-5 pb-11 lg:px-[72px]">
            {/* 1. SOLUTIONS PANEL (3 clean bold pillars + sub-service links + 2 large visual cards) */}
            {activeMenu === "solutions" ? (
              <div className="grid grid-cols-12 items-start gap-8">
                <div className="col-span-4 space-y-5 pr-6">
                  {SOLUTION_PILLARS.map((pillar) => {
                    const isFocused = activePillar === pillar.id;
                    return (
                      <div
                        key={pillar.id}
                        data-mega-item
                        onMouseEnter={() => setActivePillar(pillar.id)}
                      >
                        <button
                          type="button"
                          onClick={() => setActivePillar(pillar.id)}
                          className={cn(
                            "text-left font-display text-[20px] font-bold tracking-[-0.02em] transition-colors cursor-pointer",
                            isFocused ? "text-ink" : "text-ink/55 hover:text-ink"
                          )}
                        >
                          {pillar.title}
                        </button>
                        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5">
                          {pillar.slugs.map((slug) => {
                            const service = serviceMap.get(slug);
                            if (!service) return null;
                            return (
                              <Link
                                key={slug}
                                href={`/services/${slug}`}
                                onClick={onClose}
                                className="inline-flex items-center gap-1 text-[13px] font-medium text-ink-secondary transition-colors hover:text-accent-ink"
                              >
                                <span>{service.shortTitle}</span>
                                <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}

                  <div data-mega-item className="pt-1">
                    <Link
                      href="/services"
                      onClick={onClose}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent-ink hover:underline"
                    >
                      <span>View All 8 Services</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                {/* 2 Large Clean Visual Showcase Cards */}
                <div className="col-span-8 grid grid-cols-2 gap-6">
                  {showcasePair.map((client) => (
                    <Link
                      key={client.slug}
                      data-mega-item
                      href={`/work/${client.slug}`}
                      onClick={onClose}
                      data-cursor="view"
                      className="group block"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-dark">
                        <Image
                          src={client.coverImage.src}
                          alt={client.coverImage.alt}
                          width={client.coverImage.width}
                          height={client.coverImage.height}
                          loading="eager"
                          sizes="480px"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark/65 via-transparent to-transparent"
                        />
                        <span className="absolute bottom-3.5 left-4 font-display text-lg font-extrabold text-white">
                          {client.keyStat.value}{" "}
                          <span className="text-xs font-medium text-white/85">
                            {client.name}
                          </span>
                        </span>
                      </div>
                      <p className="mt-2.5 text-[13px] font-normal text-ink transition-colors group-hover:text-accent-ink">
                        {client.headlineResult}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}

            {/* 2. ABOUT PANEL */}
            {activeMenu === "about" ? (
              <div className="grid grid-cols-12 items-start gap-8">
                <div className="col-span-4 space-y-3.5 pr-6">
                  {ABOUT_LINKS.map((item) => (
                    <div key={item.href} data-mega-item>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="inline-block font-display text-[20px] font-bold tracking-[-0.02em] text-ink transition-all duration-200 hover:translate-x-1 hover:text-accent-ink"
                      >
                        {item.label}
                      </Link>
                    </div>
                  ))}
                </div>

                <div className="col-span-8 grid grid-cols-2 gap-6">
                  <Link
                    data-mega-item
                    href="/about"
                    onClick={onClose}
                    data-cursor="open"
                    className="group block"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-dark">
                      <Image
                        src="/images/placeholders/studio-editorial.jpg"
                        alt="Stratwings Siliguri and Bangalore creative studios"
                        width={1200}
                        height={900}
                        loading="eager"
                        sizes="480px"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <p className="mt-2.5 text-[13px] font-normal text-ink transition-colors group-hover:text-accent-ink">
                      Siliguri &amp; Bangalore Studios — How Stratwings Works
                    </p>
                  </Link>

                  <Link
                    data-mega-item
                    href="/culture"
                    onClick={onClose}
                    data-cursor="open"
                    className="group block"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-dark">
                      <Image
                        src="/images/placeholders/showreel-poster.jpg"
                        alt="Stratwings on-location commercial film shoot"
                        width={1600}
                        height={900}
                        loading="eager"
                        sizes="480px"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <p className="mt-2.5 text-[13px] font-normal text-ink transition-colors group-hover:text-accent-ink">
                      Culture, Shoots &amp; Employee of the Month Archive
                    </p>
                  </Link>
                </div>
              </div>
            ) : null}

            {/* 3. RESOURCES PANEL */}
            {activeMenu === "resources" ? (
              <div className="grid grid-cols-12 items-start gap-8">
                <div className="col-span-4 space-y-3.5 pr-6">
                  {RESOURCE_LINKS.map((item) => (
                    <div key={item.href} data-mega-item>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="inline-flex items-center gap-2.5 font-display text-[20px] font-bold tracking-[-0.02em] text-ink transition-all duration-200 hover:translate-x-1 hover:text-accent-ink"
                      >
                        <span>{item.label}</span>
                        {item.liveDot ? (
                          <span
                            aria-hidden="true"
                            className="inline-block h-2 w-2 rounded-full bg-emerald-500"
                          />
                        ) : null}
                      </Link>
                    </div>
                  ))}
                </div>

                <div className="col-span-8 grid grid-cols-2 gap-6">
                  <Link
                    data-mega-item
                    href={`/journal/${latestMonthly.journalSlug}`}
                    onClick={onClose}
                    data-cursor="open"
                    className="group block"
                  >
                    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl bg-accent p-6 text-ink transition-transform duration-300 group-hover:scale-[1.01]">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-15"
                        style={{
                          backgroundImage:
                            "radial-gradient(circle at 1px 1px, #0E0E11 1px, transparent 0)",
                          backgroundSize: "14px 14px",
                        }}
                      />
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-dark px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-on-dark">
                          <Flame className="h-3 w-3 text-accent" aria-hidden="true" />
                          {latestMonthly.displayMonth}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-ink" aria-hidden="true" />
                      </div>
                      <p className="relative z-10 font-display text-3xl font-extrabold uppercase leading-[0.95] tracking-[-0.04em] text-ink">
                        OUR MONTH
                        <br />
                        IN A NUTSHELL
                      </p>
                    </div>
                    <p className="mt-2.5 text-[13px] font-normal text-ink transition-colors group-hover:text-accent-ink">
                      Month In A Nutshell — {latestMonthly.displayMonth} Edition
                    </p>
                  </Link>

                  <Link
                    data-mega-item
                    href="/audit"
                    onClick={onClose}
                    data-cursor="open"
                    className="group block"
                  >
                    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl bg-dark p-6 text-on-dark transition-transform duration-300 group-hover:scale-[1.01]">
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-accent/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-accent">
                          Free · 48h Turnaround
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-display text-2xl font-bold leading-tight tracking-tight text-on-dark">
                          Free 15-Point Instagram &amp; Website Audit
                        </p>
                        <p className="mt-1.5 text-xs text-on-dark-muted">
                          Send your handle or URL for a complimentary growth teardown.
                        </p>
                      </div>
                    </div>
                    <p className="mt-2.5 text-[13px] font-normal text-ink transition-colors group-hover:text-accent-ink">
                      Request a Free Digital Marketing Audit
                    </p>
                  </Link>
                </div>
              </div>
            ) : null}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
