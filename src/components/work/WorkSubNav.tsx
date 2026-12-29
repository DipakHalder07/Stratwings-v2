"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export type ActivePortfolioSection =
  | "all"
  | "videos"
  | "daily-creativity"
  | "websites"
  | "brand-posts"
  | "casestudy";

interface WorkSubNavProps {
  active: ActivePortfolioSection;
  /** Number of pieces in the "All" feed. */
  allCount: number;
  children?: React.ReactNode;
}

const PORTFOLIO_LINKS: Array<{
  key: ActivePortfolioSection;
  label: string;
  href: string;
}> = [
  { key: "all", label: "All", href: "/work" },
  { key: "videos", label: "Videos", href: "/work/videos" },
  { key: "daily-creativity", label: "Daily Creativity", href: "/work?type=daily-creativity" },
  { key: "casestudy", label: "Case Studies", href: "/work?type=casestudy" },
  { key: "websites", label: "Websites", href: "/work/websites" },
  { key: "brand-posts", label: "Brand Identity", href: "/work/brand-posts" },
];

/** Flat pills on phones, the site's standard buttons from `sm` up. */
function workTabButtonClass(isActive: boolean): string {
  return cn(
    "inline-flex h-10 items-center justify-center rounded-full border px-3.5 text-[13px] font-medium whitespace-nowrap cursor-pointer sm:h-auto sm:text-sm sm:rounded-[10px] sm:px-6 sm:py-2.5 sm:leading-[1.4]",
    isActive
      ? "border-[#0E0E11] bg-[#0E0E11] text-white sm:border-[#2B2B31] sm:bg-gradient-to-b sm:from-[#2B2B31] sm:to-[#111114] sm:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(0,0,0,0.48)]"
      : "border-black/20 bg-white text-black hover:border-black sm:shadow-[0_2px_6px_-2px_rgba(0,0,0,0.06)]"
  );
}

/** Work filters: one swipeable row that fades out at the right edge on phones, wrapped from `sm` up. */
export function WorkSubNav({ active, allCount, children }: WorkSubNavProps) {
  const listRef = React.useRef<HTMLUListElement>(null);

  // Later tabs start off-screen on phones, so bring the current one into the row
  React.useLayoutEffect(() => {
    const list = listRef.current;
    const current = list?.querySelector<HTMLElement>("[aria-current]");
    if (!list || !current) return;
    const listBox = list.getBoundingClientRect();
    const box = current.getBoundingClientRect();
    list.scrollLeft += box.left - listBox.left - (listBox.width - box.width) / 2;
  }, [active]);

  return (
    <div className="container-editorial relative z-[1] bg-white">
      <nav
        aria-label="Work type"
        className="flex flex-col gap-3 pt-2 pb-5 sm:flex-row sm:items-center sm:justify-between sm:py-4"
      >
        <ul
          ref={listRef}
          className="-mx-[5vw] flex items-center gap-2 overflow-x-auto pr-14 pl-[5vw] [mask-image:linear-gradient(to_right,black_calc(100%-3.5rem),transparent)] [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:gap-2.5 sm:overflow-visible sm:px-0 sm:[mask-image:none] [&::-webkit-scrollbar]:hidden"
        >
          {PORTFOLIO_LINKS.map((item) => {
            const isActive = item.key === active;
            return (
              <li key={item.key} className="shrink-0">
                <Link
                  href={item.href}
                  scroll={item.href.startsWith("/work?") || item.key === "all" ? false : undefined}
                  aria-current={isActive ? "page" : undefined}
                  className={workTabButtonClass(isActive)}
                >
                  {item.label}
                  {item.key === "all" ? (
                    <span className={cn("ml-1", isActive ? "text-white/70" : "text-black/60")}>
                      ({allCount})
                    </span>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
        {children}
      </nav>
    </div>
  );
}
