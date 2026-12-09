"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONFIG } from "@data/site";
import type { ClientCaseStudy } from "@/types/client";
import type { MonthlyUpdate } from "@/types/monthly";
import type { ServiceDetail } from "@/types/service";
import { StratwingsLogo } from "@/components/brand/StratwingsLogo";
import { MegaMenu, type DesktopMenuKey } from "@/components/layout/MegaMenu";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { cn } from "@/lib/utils";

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

  // Close open mega-menu or mobile drawer on Escape or outside click
  React.useEffect(() => {
    if (!activeMenu && !mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveMenu(null);
        setMobileOpen(false);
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
  }, [activeMenu, mobileOpen, setActiveMenu, setMobileOpen]);

  // Morph desktop logo on scroll + keep sticky mobile/tablet header always accessible
  React.useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const isDesktop = window.innerWidth >= 1024;
      setScrolled(currentY > 12);
      setCompactLogo(isDesktop && currentY > 160);

      if (!isDesktop || activeMenu || mobileOpen) {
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

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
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
        hidden ? "-translate-y-full" : "translate-y-0",
        hasOpenMenu || mobileOpen
          ? "border-b border-transparent"
          : scrolled
            ? "border-b border-line/70"
            : "border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 w-full items-center justify-between px-5 sm:px-9 lg:h-[67.6px] lg:px-[72px]">
        {/* Left Wordmark */}
        <Link
          href="/"
          aria-label="Stratwings Home"
          className="inline-flex h-[30px] shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <StratwingsLogo tone="dark" size="md" showDot={false} compact={compactLogo} />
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

          {/* Primary glossy dark header CTA — books discovery call on Cal.com */}
          <a
            href={SITE_CONFIG.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setActiveMenu(null)}
            className="ml-4 inline-flex h-[44px] items-center justify-center gap-2.5 rounded-[10px] border border-[#2B2B31] bg-gradient-to-b from-[#2B2B31] to-[#111114] px-6 font-display text-[14px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(0,0,0,0.48)] hover:from-[#36363D] hover:to-[#18181D]"
          >
            <span>Book a Call</span>
            <SlenderArrow />
          </a>
        </div>

        {/* Minimalist 2-line hamburger toggle morphing cleanly into an X */}
        <button
          type="button"
          onClick={() => {
            const rect = headerRef.current?.getBoundingClientRect();
            if (rect && headerRef.current) {
              headerRef.current.style.setProperty(
                "--mobile-menu-top",
                `${Math.max(0, Math.floor(rect.bottom))}px`
              );
            }
            setMobileOpen(!mobileOpen);
          }}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          className="relative -mr-2.5 inline-flex h-11 w-11 items-center justify-center lg:hidden cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="relative flex h-[10px] w-[22px] flex-col justify-between"
          >
            <span
              className={cn(
                "block h-[1.75px] w-full origin-center bg-black transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                mobileOpen && "translate-y-[4.1px] rotate-45"
              )}
            />
            <span
              className={cn(
                "block h-[1.75px] w-full origin-center bg-black transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                mobileOpen && "-translate-y-[4.1px] -rotate-45"
              )}
            />
          </span>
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
      <MobileMenu
        open={mobileOpen}
        onOpenChange={setMobileOpen}
        services={services}
        latestMonthly={latestMonthly}
      />
    </header>
  );
}
