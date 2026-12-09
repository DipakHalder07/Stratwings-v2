"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SITE_CONFIG } from "@data/site";
import type { MonthlyUpdate } from "@/types/monthly";
import type { ServiceDetail } from "@/types/service";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  services: ServiceDetail[];
  latestMonthly?: MonthlyUpdate;
}

type MobileSectionKey = "work" | "solutions" | "about" | "resources";

/** Exact slender chevron matching SiteHeader (viewBox 0 0 12 8) */
function MenuChevron({ rotated }: { rotated: boolean }) {
  return (
    <svg
      viewBox="0 0 12 8"
      aria-hidden="true"
      className={cn(
        "w-3 shrink-0 text-black transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        rotated && "rotate-180"
      )}
    >
      <path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

/** Slender elongated editorial arrow matching Contact Us pill */
function SlenderArrow({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 12"
      fill="none"
      className={cn("h-3 w-6 shrink-0", className)}
    >
      <path
        d="M1 6H22M22 6L17 1M22 6L17 11"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const WORK_LINKS = [
  { label: "All Case Studies", href: "/work" },
  { label: "Website Showcase", href: "/work/websites" },
  { label: "Reels & Videos", href: "/work/videos" },
  { label: "Brand & Social Posts", href: "/work/brand-posts" },
];

const SOLUTION_GROUPS = [
  { label: "Brand Solutions", href: "/services/social-media-marketing" },
  { label: "Tech Solutions", href: "/services/website-design-development" },
  { label: "Media Solutions", href: "/services/paid-ads-ppc" },
  { label: "All 8 Services Overview", href: "/services" },
];

const ABOUT_LINKS = [
  { label: "How We Work", href: "/about" },
  { label: "Our Culture", href: "/culture" },
  { label: "Meet The Team", href: "/team" },
  { label: "Pricing & Calculator", href: "/pricing" },
  { label: "Contact & Studios", href: "/contact" },
];

const PANEL_EASE = [0.22, 1, 0.36, 1] as const;

export function MobileMenu({
  open,
  onOpenChange,
  services,
  latestMonthly,
}: MobileMenuProps) {
  const [expanded, setExpanded] = React.useState<MobileSectionKey | null>(null);
  const { stopScroll, startScroll } = useSmoothScroll();
  const prefersReducedMotion = useReducedMotion();

  React.useEffect(() => {
    if (open) {
      stopScroll();
    } else {
      startScroll();
    }
    return () => startScroll();
  }, [open, stopScroll, startScroll]);

  const closeMenu = () => {
    setExpanded(null);
    onOpenChange(false);
  };

  const toggleSection = (key: MobileSectionKey) => {
    setExpanded((prev) => (prev === key ? null : key));
  };

  const resourceLinks = [
    { label: "Journal", href: "/journal" },
    {
      label: "Month In A Nutshell",
      href: latestMonthly ? `/journal/${latestMonthly.journalSlug}` : "/month-in-a-nutshell",
      liveDot: true,
    },
    { label: "Free Brand Audit", href: "/audit" },
  ];

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.24, ease: PANEL_EASE }}
          style={{ height: "calc(100dvh - var(--mobile-menu-top, 4rem))" }}
          className="absolute inset-x-0 top-full z-40 flex flex-col border-t border-black/10 bg-white text-black lg:hidden"
        >
          {/* Scrollable navigation matching Desktop editorial typography & spacing */}
          <nav
            aria-label="Mobile navigation links"
            data-lenis-prevent
            className="flex-1 overflow-y-auto px-5 py-4 pb-6 sm:px-9"
          >
            <ul className="divide-y divide-black/10">
              {/* 1. Work */}
              <li className="py-3.5">
                <button
                  type="button"
                  onClick={() => toggleSection("work")}
                  aria-expanded={expanded === "work"}
                  className="flex w-full items-center justify-between py-1 text-left font-display text-[20px] font-semibold tracking-[-0.015em] text-black cursor-pointer"
                >
                  <span>Work</span>
                  <MenuChevron rotated={expanded === "work"} />
                </button>
                <AnimatePresence initial={false}>
                  {expanded === "work" ? (
                    <motion.div
                      key="mobile-work"
                      initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: PANEL_EASE }}
                      className="overflow-hidden"
                    >
                      <ul className="grid grid-cols-1 gap-0.5 pt-2.5 pl-0.5 sm:grid-cols-2">
                        {WORK_LINKS.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={closeMenu}
                              className="block py-2 text-[15px] font-medium text-black/75 hover:text-black"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </li>

              {/* 2. Solutions */}
              <li className="py-3.5">
                <button
                  type="button"
                  onClick={() => toggleSection("solutions")}
                  aria-expanded={expanded === "solutions"}
                  className="flex w-full items-center justify-between py-1 text-left font-display text-[20px] font-semibold tracking-[-0.015em] text-black cursor-pointer"
                >
                  <span>Solutions</span>
                  <MenuChevron rotated={expanded === "solutions"} />
                </button>
                <AnimatePresence initial={false}>
                  {expanded === "solutions" ? (
                    <motion.div
                      key="mobile-solutions"
                      initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: PANEL_EASE }}
                      className="overflow-hidden"
                    >
                      <ul className="grid grid-cols-1 gap-0.5 pt-2.5 pb-2 pl-0.5 sm:grid-cols-2">
                        {SOLUTION_GROUPS.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={closeMenu}
                              className="block py-2 text-[15px] font-medium text-black/80 hover:text-black"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <ul className="grid grid-cols-1 gap-0.5 border-t border-black/10 pt-2 pl-0.5 sm:grid-cols-2">
                        {services.map((service) => (
                          <li key={service.slug}>
                            <Link
                              href={`/services/${service.slug}`}
                              onClick={closeMenu}
                              className="flex items-center gap-2.5 py-1.5 text-sm text-black/65 hover:text-black"
                            >
                              <span className="font-display text-xs font-semibold text-[#2257EB] tabular-nums">
                                {service.index}
                              </span>
                              <span>{service.title}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </li>

              {/* 3. About */}
              <li className="py-3.5">
                <button
                  type="button"
                  onClick={() => toggleSection("about")}
                  aria-expanded={expanded === "about"}
                  className="flex w-full items-center justify-between py-1 text-left font-display text-[20px] font-semibold tracking-[-0.015em] text-black cursor-pointer"
                >
                  <span>About</span>
                  <MenuChevron rotated={expanded === "about"} />
                </button>
                <AnimatePresence initial={false}>
                  {expanded === "about" ? (
                    <motion.div
                      key="mobile-about"
                      initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: PANEL_EASE }}
                      className="overflow-hidden"
                    >
                      <ul className="grid grid-cols-1 gap-0.5 pt-2.5 pl-0.5 sm:grid-cols-2">
                        {ABOUT_LINKS.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={closeMenu}
                              className="block py-2 text-[15px] font-medium text-black/75 hover:text-black"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </li>

              {/* 4. Resources */}
              <li className="py-3.5">
                <button
                  type="button"
                  onClick={() => toggleSection("resources")}
                  aria-expanded={expanded === "resources"}
                  className="flex w-full items-center justify-between py-1 text-left font-display text-[20px] font-semibold tracking-[-0.015em] text-black cursor-pointer"
                >
                  <span>Resources</span>
                  <MenuChevron rotated={expanded === "resources"} />
                </button>
                <AnimatePresence initial={false}>
                  {expanded === "resources" ? (
                    <motion.div
                      key="mobile-resources"
                      initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: PANEL_EASE }}
                      className="overflow-hidden"
                    >
                      <ul className="grid grid-cols-1 gap-0.5 pt-2.5 pl-0.5 sm:grid-cols-2">
                        {resourceLinks.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={closeMenu}
                              className="inline-flex items-center gap-2 py-2 text-[15px] font-medium text-black/75 hover:text-black"
                            >
                              <span>{item.label}</span>
                              {item.liveDot ? (
                                <span
                                  aria-hidden="true"
                                  className="inline-block h-2 w-2 rounded-full bg-[#2257EB]"
                                />
                              ) : null}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </li>

              {/* 5. Careers */}
              <li className="py-3.5">
                <Link
                  href="/careers"
                  onClick={closeMenu}
                  className="flex items-center justify-between py-1 font-display text-[20px] font-semibold tracking-[-0.015em] text-black hover:text-black/65"
                >
                  <span>Careers</span>
                </Link>
              </li>
            </ul>
          </nav>

          {/* Clean single primary Book a Call CTA + subtle studio metadata line matching Desktop */}
          <div className="shrink-0 border-t border-black/10 bg-white px-5 pt-4 pb-6 sm:px-9">
            <a
              href={SITE_CONFIG.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="inline-flex h-[46px] w-full items-center justify-center gap-2.5 rounded-[10px] border border-[#2B2B31] bg-gradient-to-b from-[#2B2B31] to-[#111114] px-7 font-display text-[14px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(0,0,0,0.48)] hover:from-[#36363D] hover:to-[#18181D]"
            >
              <span>Book a Call</span>
              <SlenderArrow />
            </a>
            <div className="mt-3 flex items-center justify-between text-xs text-[#6E6D77]">
              <span>Siliguri &amp; Bangalore, India</span>
              <a href="tel:+918918926359" className="font-medium text-black hover:text-[#2257EB]">
                +91 89189 26359
              </a>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
