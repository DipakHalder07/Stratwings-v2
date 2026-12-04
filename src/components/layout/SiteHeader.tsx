"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import type { ClientCaseStudy } from "@/types/client";
import type { MonthlyUpdate } from "@/types/monthly";
import type { ServiceDetail } from "@/types/service";
import { StratwingsLogo } from "@/components/brand/StratwingsLogo";
import { HeaderDivisionCycle } from "@/components/brand/HeaderDivisionCycle";
import { MegaMenu, type DesktopMenuKey } from "@/components/layout/MegaMenu";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

interface SiteHeaderProps {
  services: ServiceDetail[];
  featuredClients: ClientCaseStudy[];
  latestMonthly: MonthlyUpdate;
}

/** Slender elongated editorial arrow matching the live reference button */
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

export function SiteHeader({
  services,
  featuredClients,
  latestMonthly,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const [hidden, setHidden] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [compactLogo, setCompactLogo] = React.useState(false);

  const [openMenuState, setOpenMenuState] = React.useState<{
    key: DesktopMenuKey;
    forPath: string;
  }>({ key: null, forPath: pathname });

  const [mobileOpenPath, setMobileOpenPath] = React.useState<string | null>(null);

  const activeMenu: DesktopMenuKey =
    openMenuState.forPath === pathname ? openMenuState.key : null;
  const mobileOpen = mobileOpenPath === pathname;

  const setActiveMenu = React.useCallback(
    (next: DesktopMenuKey | ((prev: DesktopMenuKey) => DesktopMenuKey)) => {
      setOpenMenuState((prev) => {
        const currentKey = prev.forPath === pathname ? prev.key : null;
        const resolved = typeof next === "function" ? next(currentKey) : next;
        return { key: resolved, forPath: pathname };
      });
    },
    [pathname]
  );

  const setMobileOpen = React.useCallback(
    (next: boolean) => {
      setMobileOpenPath(next ? pathname : null);
    },
    [pathname]
  );

  const headerRef = React.useRef<HTMLElement>(null);
  const lastScrollY = React.useRef(0);
  const closeTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverOpenedRef = React.useRef<{ key: DesktopMenuKey; at: number }>({
    key: null,
    at: 0,
  });

  // Close open mega-menu on Escape or outside click
  React.useEffect(() => {
    if (!activeMenu) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveMenu(null);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [activeMenu, setActiveMenu]);

  // Morph logo on scroll + hide on fast scroll down / reveal immediately on scroll up
  React.useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 12);
      setCompactLogo(currentY > 160);

      if (activeMenu || mobileOpen) {
        setHidden(false);
        lastScrollY.current = currentY;
        return;
      }

      const delta = currentY - lastScrollY.current;
      if (currentY > 240 && delta > 10) {
        setHidden(true);
      } else if (delta < -4 || currentY < 100) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeMenu, mobileOpen]);

  const cancelClose = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 160);
  };

  const handleHoverOpen = (key: DesktopMenuKey) => {
    cancelClose();
    if (activeMenu !== key) {
      hoverOpenedRef.current = { key, at: Date.now() };
      setActiveMenu(key);
    }
  };

  const handleTriggerClick = (key: DesktopMenuKey) => {
    if (
      hoverOpenedRef.current.key === key &&
      Date.now() - hoverOpenedRef.current.at < 450
    ) {
      return;
    }
    setActiveMenu((prev) => (prev === key ? null : key));
  };

  const hasOpenMenu = activeMenu !== null;

  return (
    <header
      ref={headerRef}
      onMouseLeave={scheduleClose}
      onMouseEnter={cancelClose}
      className={cn(
        "sticky top-0 z-40 w-full transition-transform duration-300 ease-out",
        hidden ? "-translate-y-full" : "translate-y-0",
        // Seamless single-sheet surface when mega-menu is open (no mid-seam hairline)
        hasOpenMenu
          ? "bg-canvas border-b border-transparent"
          : scrolled
            ? "border-b border-line/70 bg-canvas/96 backdrop-blur-md"
            : "border-b border-transparent bg-canvas"
      )}
    >
      <div className="mx-auto flex h-[68px] w-full items-center justify-between px-5 sm:px-9 lg:px-[72px]">
        {/* Left Wordmark + Baseline-aligned cycling division (visible on all breakpoints) */}
        <Link
          href="/"
          aria-label="Stratwings Home"
          className="inline-flex shrink-0 items-center gap-1 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <StratwingsLogo tone="dark" size="md" showDot={false} compact={compactLogo} />
          <HeaderDivisionCycle className="mt-0.5" />
        </Link>

        {/* Desktop Nav — exact live-site horizontal distribution (starts ~42% across, right-aligned CTA) */}
        <div className="hidden items-center lg:flex">
          <nav aria-label="Primary navigation" className="flex items-center">
            <Link
              href="/work"
              onMouseEnter={() => setActiveMenu(null)}
              className={cn(
                "flex h-[68px] items-center px-5 text-[14px] font-medium tracking-[-0.01em] transition-opacity duration-200 xl:px-6",
                hasOpenMenu
                  ? "text-ink opacity-35 hover:opacity-100"
                  : pathname.startsWith("/work")
                    ? "text-accent-ink"
                    : "text-ink hover:opacity-65"
              )}
            >
              Work
            </Link>

            <button
              type="button"
              aria-expanded={activeMenu === "solutions"}
              aria-controls="header-mega-panel"
              onMouseEnter={() => handleHoverOpen("solutions")}
              onClick={() => handleTriggerClick("solutions")}
              className={cn(
                "inline-flex h-[68px] items-center gap-1.5 px-5 text-[14px] font-medium tracking-[-0.01em] transition-opacity duration-200 cursor-pointer xl:px-6",
                hasOpenMenu && activeMenu !== "solutions"
                  ? "text-ink opacity-35 hover:opacity-100"
                  : "text-ink"
              )}
            >
              <span>Solutions</span>
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 stroke-[1.9] transition-transform duration-200",
                  activeMenu === "solutions" && "rotate-180"
                )}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              aria-expanded={activeMenu === "about"}
              aria-controls="header-mega-panel"
              onMouseEnter={() => handleHoverOpen("about")}
              onClick={() => handleTriggerClick("about")}
              className={cn(
                "inline-flex h-[68px] items-center gap-1.5 px-5 text-[14px] font-medium tracking-[-0.01em] transition-opacity duration-200 cursor-pointer xl:px-6",
                hasOpenMenu && activeMenu !== "about"
                  ? "text-ink opacity-35 hover:opacity-100"
                  : "text-ink"
              )}
            >
              <span>About</span>
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 stroke-[1.9] transition-transform duration-200",
                  activeMenu === "about" && "rotate-180"
                )}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              aria-expanded={activeMenu === "resources"}
              aria-controls="header-mega-panel"
              onMouseEnter={() => handleHoverOpen("resources")}
              onClick={() => handleTriggerClick("resources")}
              className={cn(
                "inline-flex h-[68px] items-center gap-1.5 px-5 text-[14px] font-medium tracking-[-0.01em] transition-opacity duration-200 cursor-pointer xl:px-6",
                hasOpenMenu && activeMenu !== "resources"
                  ? "text-ink opacity-35 hover:opacity-100"
                  : "text-ink"
              )}
            >
              <span>Resources</span>
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 stroke-[1.9] transition-transform duration-200",
                  activeMenu === "resources" && "rotate-180"
                )}
                aria-hidden="true"
              />
            </button>

            <Link
              href="/careers"
              onMouseEnter={() => setActiveMenu(null)}
              className={cn(
                "flex h-[68px] items-center px-5 text-[14px] font-medium tracking-[-0.01em] transition-opacity duration-200 xl:px-6",
                hasOpenMenu
                  ? "text-ink opacity-35 hover:opacity-100"
                  : pathname.startsWith("/careers")
                    ? "text-accent-ink"
                    : "text-ink hover:opacity-65"
              )}
            >
              Careers
            </Link>
          </nav>

          {/* Exact live-site proportions: 47px height, 32px horiz padding, slender elongated arrow */}
          <Link
            href="/contact"
            onMouseEnter={() => setActiveMenu(null)}
            onClick={() =>
              trackEvent("cta_click", { location: "header", target: "/contact" })
            }
            className="group relative ml-5 inline-flex h-[47px] min-w-[176px] items-center justify-center gap-3 overflow-hidden rounded-full bg-[#000000] px-8 text-[14px] font-medium text-white transition-transform duration-200 active:scale-[0.98]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 translate-y-full rounded-full bg-accent transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
            />
            <span className="relative z-10 transition-colors duration-200 group-hover:text-ink">
              Contact Us
            </span>
            <SlenderArrow className="relative z-10 transition-all duration-300 group-hover:translate-x-1 group-hover:text-ink" />
          </Link>
        </div>

        {/* Minimalist 2-line editorial menu toggle on Tablet & Mobile (matches live reference) */}
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          className="group inline-flex h-10 w-10 flex-col items-end justify-center gap-[6px] lg:hidden cursor-pointer"
        >
          <span className="block h-[1.75px] w-7 bg-ink transition-transform duration-200 group-hover:translate-x-0.5" />
          <span className="block h-[1.75px] w-7 bg-ink transition-transform duration-200 group-hover:-translate-x-0.5" />
        </button>
      </div>

      {/* Unified Seamless Full-Width Visual Mega Menu Panel */}
      <MegaMenu
        activeMenu={activeMenu}
        services={services}
        featuredClients={featuredClients}
        latestMonthly={latestMonthly}
        onClose={() => setActiveMenu(null)}
      />

      {/* Full-screen Mobile Navigation */}
      <MobileMenu open={mobileOpen} onOpenChange={setMobileOpen} services={services} />
    </header>
  );
}
