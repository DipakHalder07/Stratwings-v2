"use client";

import * as React from "react";
import Link from "next/link";
import {
    Asterisk,
  CalendarDays,
  Component,
  Film,
  Globe,
  LayoutGrid,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import {
  BRAND_POST_PORTFOLIO,
  COMMERCIAL_VIDEOS,
  VERTICAL_REELS_PORTFOLIO,
  WEBSITE_PORTFOLIO,
} from "@data/portfolios";
import { HOTEL_VIDEOS } from "@data/hotel-media";
import { CLIENTS } from "@data/clients";
import { NUTSHELL_EDITIONS } from "@data/nutshell";
import { DAILY_CREATIVITY_COUNT } from "@/components/work/DailyCreativityView";
import { cn } from "@/lib/utils";

export type ActivePortfolioSection =
  | "all"
  | "videos"
  | "daily-creativity"
  | "websites"
  | "brand-posts"
  | "casestudy"
  | "wings";

interface WorkSubNavProps {
  active: ActivePortfolioSection;
  /** Number of pieces in the "All" feed. */
  allCount: number;
  children?: React.ReactNode;
}

const VIDEOS_COUNT =
  COMMERCIAL_VIDEOS.length + VERTICAL_REELS_PORTFOLIO.length + HOTEL_VIDEOS.length;

const PORTFOLIO_LINKS: Array<{
  key: ActivePortfolioSection;
  label: string;
  href: string;
  icon: LucideIcon;
  count?: number;
}> = [
  { key: "all", label: "All", href: "/work", icon: Asterisk },
  { key: "videos", label: "Videos", href: "/work/videos", icon: Film, count: VIDEOS_COUNT },
  {
    key: "daily-creativity",
    label: "Daily Creativity",
    href: "/work?type=daily-creativity",
    icon: Sparkles,
    count: DAILY_CREATIVITY_COUNT,
  },
  {
    key: "casestudy",
    label: "Case Studies",
    href: "/work?type=casestudy",
    icon: LayoutGrid,
    count: CLIENTS.length,
  },
  {
    key: "wings",
    label: "Wings of the Month",
    href: "/wings-of-the-month",
    icon: CalendarDays,
    count: NUTSHELL_EDITIONS.length,
  },
  {
    key: "websites",
    label: "Websites",
    href: "/work/websites",
    icon: Globe,
    count: WEBSITE_PORTFOLIO.length,
  },
  {
    key: "brand-posts",
    label: "Brand Identity",
    href: "/work/brand-posts",
    icon: Component,
    count: BRAND_POST_PORTFOLIO.length,
  },
];

/** Preserves previous pill position across route transitions so the active pill glides continuously. */
let lastPillRect: { left: number; width: number } | null = null;

/** Segmented pill bar with smooth sliding active indicator and zero vertical shift across tabs. */
export function WorkSubNav({ active, allCount, children }: WorkSubNavProps) {
  const scrollWrapRef = React.useRef<HTMLDivElement>(null);
  const listRef = React.useRef<HTMLUListElement>(null);
  const pillRef = React.useRef<HTMLSpanElement>(null);

  React.useLayoutEffect(() => {
    const list = listRef.current;
    const pill = pillRef.current;
    const current = list?.querySelector<HTMLElement>("[aria-current='page']");
    if (!list || !pill || !current) return;

    const targetLeft = current.offsetLeft;
    const targetWidth = current.offsetWidth;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;

    const setImmediate = (left: number, width: number) => {
      pill.style.transition = "none";
      pill.style.width = `${width}px`;
      pill.style.transform = `translate3d(${left}px, 0, 0)`;
      pill.style.opacity = "1";
    };

    if (
      lastPillRect &&
      !reduceMotion &&
      (lastPillRect.left !== targetLeft || lastPillRect.width !== targetWidth)
    ) {
      setImmediate(lastPillRect.left, lastPillRect.width);
      // Force layout flush so browser animates cleanly from previous tab to current tab
      void pill.offsetWidth;
      rafId = window.requestAnimationFrame(() => {
        pill.style.transition =
          "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), width 280ms cubic-bezier(0.22, 1, 0.36, 1)";
        pill.style.width = `${targetWidth}px`;
        pill.style.transform = `translate3d(${targetLeft}px, 0, 0)`;
      });
    } else {
      setImmediate(targetLeft, targetWidth);
    }

    lastPillRect = { left: targetLeft, width: targetWidth };

    const scroller = scrollWrapRef.current;
    if (scroller && scroller.scrollWidth > scroller.clientWidth) {
      const targetScroll =
        targetLeft - (scroller.clientWidth - targetWidth) / 2;
      scroller.scrollTo({
        left: Math.max(0, targetScroll),
        behavior: reduceMotion ? "auto" : "smooth",
      });
    }

    const onResize = () => {
      const left = current.offsetLeft;
      const width = current.offsetWidth;
      setImmediate(left, width);
      lastPillRect = { left, width };
    };
    window.addEventListener("resize", onResize);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, [active]);

  return (
    <div className="container-editorial relative z-[1] bg-white">
      <nav
        aria-label="Work type"
        className="flex flex-col gap-3 pt-1 pb-6 lg:flex-row lg:items-center lg:justify-between lg:py-4 lg:pb-8"
      >
        <div
          ref={scrollWrapRef}
          className="max-w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <ul
            ref={listRef}
            className="relative flex w-fit items-center gap-0.5 rounded-full bg-[#F4F4F5] p-1 dark:bg-[#141926]"
          >
            {/* Sliding active pill */}
            <span
              ref={pillRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-white opacity-0 shadow-[0_1px_3px_rgb(0_0_0/0.08),0_1px_2px_rgb(0_0_0/0.04)] dark:bg-[#263149] dark:ring-1 dark:ring-white/12 dark:shadow-[0_2px_8px_rgb(0_0_0/0.45)]"
            />
            {PORTFOLIO_LINKS.map((item) => {
              const isActive = item.key === active;
              const Icon = item.icon;
              const count = item.key === "all" ? allCount : item.count;

              return (
                <li key={item.key} className="shrink-0">
                  <Link
                    href={item.href}
                    scroll={false}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative z-10 flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-sm outline-none sm:px-3 cursor-pointer select-none",
                      isActive
                        ? "text-[#0A0A0A] dark:text-white"
                        : "text-[#52525B] hover:text-[#0A0A0A] dark:text-[#9AA4B8] dark:hover:text-white"
                    )}
                  >
                    <Icon
                      className={cn(
                        "size-3.5 shrink-0 stroke-[1.75]",
                        isActive
                          ? "text-[#0A0A0A] dark:text-white"
                          : "text-[#52525B] dark:text-[#9AA4B8]"
                      )}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                    {typeof count === "number" ? (
                      <span className="text-xs tabular-nums text-[#71717A] dark:text-[#7D879C]">
                        {count}
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {children ? <div className="flex shrink-0 items-center gap-3">{children}</div> : null}
      </nav>
    </div>
  );
}
