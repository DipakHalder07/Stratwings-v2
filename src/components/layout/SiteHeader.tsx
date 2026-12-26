"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import type { ClientCaseStudy } from "@/types/client";
import type { ServiceDetail } from "@/types/service";
import { StratwingsLogo } from "@/components/brand/StratwingsLogo";
import { MegaMenu, type DesktopMenuKey } from "@/components/layout/MegaMenu";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { CalEmbedInit } from "@/components/shared/CalBooker";
import { CAL_POPUP_ATTRS } from "@/lib/cal";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
  services: ServiceDetail[];
  featuredClients: ClientCaseStudy[];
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

export function SiteHeader({
  services,
  featuredClients,
}: SiteHeaderProps) {
  const pathname = usePathname();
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

  // Track scroll state: transparent at page top, crisp frosted white background on scroll
  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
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
        "sticky top-0 z-50 w-full motion-safe:transition-[background-color,border-color,box-shadow] motion-safe:duration-300",
        hasOpenMenu || mobileOpen
          ? "border-b border-transparent bg-white"
          : scrolled
            ? "border-b border-line/70 bg-white/95 shadow-[0_6px_24px_-16px_rgba(14,14,17,0.12)] backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-5 sm:px-9 lg:h-[67.6px] lg:px-[72px]">
        {/* Left Wordmark */}
        <Link
          href="/"
          aria-label="Stratwings Home"
          className="inline-flex h-[30px] shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <StratwingsLogo tone="dark" size="md" showDot={false} />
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
              onMouseLeave={scheduleClose}
              onClick={() => handleTriggerClick("solutions")}
              className={cn(
                "inline-flex items-center gap-2 py-1.5 text-[14px] font-medium cursor-pointer",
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
              onMouseLeave={scheduleClose}
              onClick={() => handleTriggerClick("about")}
              className={cn(
                "inline-flex items-center gap-2 py-1.5 text-[14px] font-medium cursor-pointer",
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
              onMouseLeave={scheduleClose}
              onClick={() => handleTriggerClick("resources")}
              className={cn(
                "inline-flex items-center gap-2 py-1.5 text-[14px] font-medium cursor-pointer",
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
                "inline-flex items-center py-1.5 text-[14px] font-medium",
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

          {/* Primary glossy dark header CTA — opens Cal.com popup modal in-place */}
          <button
            type="button"
            {...CAL_POPUP_ATTRS}
            onMouseEnter={() => setActiveMenu(null)}
            className="ml-8 inline-flex h-[44px] cursor-pointer items-center justify-center gap-2.5 rounded-[10px] border border-[#2B2B31] bg-gradient-to-b from-[#2B2B31] to-[#111114] px-6 font-display text-[14px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(0,0,0,0.48)] hover:from-[#36363D] hover:to-[#18181D]"
          >
            <span>Book a Call</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
        <CalEmbedInit />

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
      <div onMouseEnter={cancelClose} onMouseLeave={scheduleClose}>
        <MegaMenu
          activeMenu={activeMenu}
          featuredClients={featuredClients}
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
