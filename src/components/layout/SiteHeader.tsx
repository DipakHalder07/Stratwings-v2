"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import type { ServiceDetail } from "@/types/service";
import { StratwingsLogo } from "@/components/brand/StratwingsLogo";
import { MegaMenu, type DesktopMenuKey } from "@/components/layout/MegaMenu";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ThemeToggle, useThemeMode } from "@/components/layout/ThemeToggle";
import { CalEmbedInit } from "@/components/shared/CalBooker";
import { CAL_POPUP_ATTRS } from "@/lib/cal";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
  services: ServiceDetail[];
}

/** Slender header dropdown chevron SVG (viewBox 0 0 12 8) */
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

export function SiteHeader({ services }: SiteHeaderProps) {
  const pathname = usePathname();
  const isDark = useThemeMode() === "dark";
  const [scrolled, setScrolled] = React.useState(false);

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

  // Track scroll state: completely transparent & borderless at page top, solid frosted white + border once scrolled
  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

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
      className={cn(
        "sticky top-0 z-50 w-full motion-safe:transition-[background-color,box-shadow] motion-safe:duration-150",
        hasOpenMenu || mobileOpen
          ? "border-b-0 bg-white shadow-none dark:bg-[#0B0F1A]"
          : scrolled
            ? "border-b border-line/70 bg-white/95 backdrop-blur-md shadow-[0_6px_24px_-16px_rgba(14,14,17,0.12)] dark:bg-[#07090F]/90 dark:shadow-[0_6px_24px_-16px_rgba(0,0,0,0.65)]"
            : "border-b-0 bg-transparent shadow-none"
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-5 sm:px-9 lg:h-[67.6px] lg:px-[72px]">
        {/* Left Wordmark */}
        <Link
          href="/"
          aria-label="Stratwings Home"
          className="inline-flex h-9 shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <StratwingsLogo tone={isDark ? "light" : "dark"} size="md" showDot={false} />
        </Link>

        {/* Desktop Nav — tight text-only hover targets with clean gap-10 spacing */}
        <div className="hidden items-center lg:flex">
          <nav aria-label="Primary navigation" className="flex items-center gap-10">
            <Link
              href="/work"
              onMouseEnter={() => setActiveMenu(null)}
              className={cn(
                "inline-flex items-center py-1.5 text-[14px] font-medium",
                hasOpenMenu
                  ? "text-ink/40 hover:text-ink"
                  : pathname.startsWith("/work")
                    ? "text-ink"
                    : "text-ink hover:text-ink/65"
              )}
            >
              Work
            </Link>

            <button
              type="button"
              aria-expanded={activeMenu === "solutions"}
              aria-controls="header-mega-panel"
              onMouseEnter={() => handleHoverOpen("solutions")}
              onMouseLeave={scheduleClose}
              onClick={() => handleTriggerClick("solutions")}
              className={cn(
                "inline-flex items-center gap-2 py-1.5 text-[14px] font-medium cursor-pointer",
                hasOpenMenu && activeMenu !== "solutions"
                  ? "text-ink/40 hover:text-ink"
                  : "text-ink"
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
              onMouseLeave={scheduleClose}
              onClick={() => handleTriggerClick("about")}
              className={cn(
                "inline-flex items-center gap-2 py-1.5 text-[14px] font-medium cursor-pointer",
                hasOpenMenu && activeMenu !== "about"
                  ? "text-ink/40 hover:text-ink"
                  : "text-ink"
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
              onMouseLeave={scheduleClose}
              onClick={() => handleTriggerClick("resources")}
              className={cn(
                "inline-flex items-center gap-2 py-1.5 text-[14px] font-medium cursor-pointer",
                hasOpenMenu && activeMenu !== "resources"
                  ? "text-ink/40 hover:text-ink"
                  : "text-ink"
              )}
            >
              <span>Resources</span>
              <NavChevron rotated={activeMenu === "resources"} />
            </button>

            <Link
              href="/careers"
              onMouseEnter={() => setActiveMenu(null)}
              className={cn(
                "inline-flex items-center py-1.5 text-[14px] font-medium",
                hasOpenMenu
                  ? "text-ink/40 hover:text-ink"
                  : pathname.startsWith("/careers")
                    ? "text-ink"
                    : "text-ink hover:text-ink/65"
              )}
            >
              Careers
            </Link>
          </nav>

          {/* Theme toggle + primary header CTA — opens Cal.com popup modal in-place */}
          <ThemeToggle className="ml-7" />
          <Button
            type="button"
            variant="primary"
            size="md"
            {...CAL_POPUP_ATTRS}
            onMouseEnter={() => setActiveMenu(null)}
            className="ml-3"
          >
            Book a Call
          </Button>
        </div>
        <CalEmbedInit />

        {/* Mobile Theme Toggle + Minimalist 2-line hamburger toggle morphing cleanly into an X */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle className="h-9 w-9" />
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
            className="relative -mr-2.5 inline-flex h-11 w-11 items-center justify-center cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="relative flex h-[10px] w-[22px] flex-col justify-between"
            >
              <span
                className={cn(
                  "block h-[1.75px] w-full origin-center bg-ink transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  mobileOpen && "translate-y-[4.1px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "block h-[1.75px] w-full origin-center bg-ink transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  mobileOpen && "-translate-y-[4.1px] -rotate-45"
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Unified Seamless Full-Width Visual Mega Menu Panel */}
      <div onMouseEnter={cancelClose} onMouseLeave={scheduleClose}>
        <MegaMenu
          activeMenu={activeMenu}
          onClose={() => setActiveMenu(null)}
        />
      </div>

      {/* Full-screen Mobile Navigation */}
      <MobileMenu
        open={mobileOpen}
        onOpenChange={setMobileOpen}
        services={services}
      />
    </header>
  );
}
