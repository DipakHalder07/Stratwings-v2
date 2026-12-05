"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
  monthlyUpdates?: MonthlyUpdate[];
}

/** Exact slender chevron matching Schbang live header SVG (viewBox 0 0 12 8) */
function NavChevron({ rotated }: { rotated: boolean }) {
  return (
    <svg
      viewBox="0 0 12 8"
      aria-hidden="true"
      className={cn(
        "w-3 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        rotated && "rotate-180"
      )}
    >
      <path
        d="M1 1.5l5 5 5-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

/** Slender elongated editorial arrow matching the Contact Us pill */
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
  monthlyUpdates = [],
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
        "sticky top-0 z-50 w-full bg-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        hidden ? "-translate-y-[105px]" : "translate-y-0",
        hasOpenMenu
          ? "border-b border-transparent"
          : scrolled
            ? "border-b border-line/70"
            : "border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 w-full items-center justify-between px-5 sm:px-9 lg:h-[67.6px] lg:px-[72px]">
        {/* Left Wordmark + Division Label */}
        <Link
          href="/"
          aria-label="Stratwings Home"
          className="inline-flex h-[30px] shrink-0 items-center gap-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <StratwingsLogo tone="dark" size="md" showDot={false} compact={compactLogo} />
          <HeaderDivisionCycle className="mt-0.5" />
        </Link>

        {/* Desktop Nav — pixel-exact Schbang spacing: px-6, h-[67.6px], 14px font-medium */}
        <div className="hidden items-center lg:flex">
          <nav aria-label="Primary navigation" className="flex h-[67.6px] items-center">
            <Link
              href="/work"
              onMouseEnter={() => setActiveMenu(null)}
              className={cn(
                "flex h-full items-center px-6 text-[14px] font-medium",
                hasOpenMenu
                  ? "text-black/35 hover:text-black"
                  : pathname.startsWith("/work")
                    ? "text-black"
                    : "text-black hover:text-black/65"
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
                "inline-flex h-full items-center gap-2 px-6 text-[14px] font-medium cursor-pointer",
                hasOpenMenu && activeMenu !== "solutions"
                  ? "text-black/35 hover:text-black"
                  : "text-black"
              )}
            >
              <span>Solutions</span>
              <NavChevron rotated={activeMenu === "solutions"} />
            </button>

            <button
              type="button"
              aria-expanded={activeMenu === "about"}
              aria-controls="header-mega-panel"
              onMouseEnter={() => handleHoverOpen("about")}
              onClick={() => handleTriggerClick("about")}
              className={cn(
                "inline-flex h-full items-center gap-2 px-6 text-[14px] font-medium cursor-pointer",
                hasOpenMenu && activeMenu !== "about"
                  ? "text-black/35 hover:text-black"
                  : "text-black"
              )}
            >
              <span>About</span>
              <NavChevron rotated={activeMenu === "about"} />
            </button>

            <button
              type="button"
              aria-expanded={activeMenu === "resources"}
              aria-controls="header-mega-panel"
              onMouseEnter={() => handleHoverOpen("resources")}
              onClick={() => handleTriggerClick("resources")}
              className={cn(
                "inline-flex h-full items-center gap-2 px-6 text-[14px] font-medium cursor-pointer",
                hasOpenMenu && activeMenu !== "resources"
                  ? "text-black/35 hover:text-black"
                  : "text-black"
              )}
            >
              <span>Resources</span>
              <NavChevron rotated={activeMenu === "resources"} />
            </button>

            <Link
              href="/careers"
              onMouseEnter={() => setActiveMenu(null)}
              className={cn(
                "flex h-full items-center px-6 text-[14px] font-medium",
                hasOpenMenu
                  ? "text-black/35 hover:text-black"
                  : pathname.startsWith("/careers")
                    ? "text-black"
                    : "text-black hover:text-black/65"
              )}
            >
              Careers
            </Link>
          </nav>

          {/* Exact live-site proportions: ml-4 (16px), px-8 py-3 -> 47.2px x ~176px flat black pill */}
          <Link
            href="/contact"
            onMouseEnter={() => setActiveMenu(null)}
            onClick={() =>
              trackEvent("cta_click", { location: "header", target: "/contact" })
            }
            className="ml-4 inline-flex h-[47px] items-center justify-center gap-2.5 rounded-full bg-[#000000] px-8 py-3 font-display text-[14px] font-medium text-white hover:bg-[#1a1a1f]"
          >
            <span>Contact Us</span>
            <SlenderArrow />
          </Link>
        </div>

        {/* Minimalist 2-line hamburger toggle on Tablet & Mobile matching Schbang live header */}
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          className="relative inline-flex h-10 w-[30px] flex-col items-center justify-center gap-[6px] lg:hidden cursor-pointer"
        >
          <span className="block h-[2px] w-[30px] bg-black" />
          <span className="block h-[2px] w-[30px] bg-black" />
        </button>
      </div>

      {/* Unified Seamless Full-Width Visual Mega Menu Panel */}
      <MegaMenu
        activeMenu={activeMenu}
        services={services}
        featuredClients={featuredClients}
        latestMonthly={latestMonthly}
        monthlyUpdates={monthlyUpdates}
        onClose={() => setActiveMenu(null)}
      />

      {/* Full-screen Mobile Navigation */}
      <MobileMenu open={mobileOpen} onOpenChange={setMobileOpen} services={services} />
    </header>
  );
}
