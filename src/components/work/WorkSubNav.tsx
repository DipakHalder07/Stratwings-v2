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
}

const PORTFOLIO_LINKS: Array<{
  key: ActivePortfolioSection;
  label: string;
  href: string;
}> = [
  { key: "all", label: "All", href: "/work" },
  { key: "videos", label: "Videos", href: "/work/videos" },
  { key: "daily-creativity", label: "Daily Creativity", href: "/work?type=daily-creativity" },
  { key: "websites", label: "Websites", href: "/work/websites" },
  { key: "brand-posts", label: "Brand & Posts", href: "/work/brand-posts" },
  { key: "casestudy", label: "Casestudy", href: "/work?type=casestudy" },
];

export function workTabButtonClass(isActive: boolean): string {
  return cn(
    "inline-flex items-center justify-center rounded-[10px] border px-5 py-2.5 text-xs font-medium leading-[1.4] cursor-pointer sm:px-6 sm:text-sm",
    isActive
      ? "border-[#2B2B31] bg-gradient-to-b from-[#2B2B31] to-[#111114] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(0,0,0,0.48)]"
      : "border-black/20 bg-white text-black shadow-[0_2px_6px_-2px_rgba(0,0,0,0.06)] hover:border-black"
  );
}

export function WorkSubNav({ active }: WorkSubNavProps) {
  return (
    <div className="relative z-[1] bg-white px-[5%]">
      <nav
        aria-label="Work type"
        className="flex flex-col gap-3 py-2 sm:flex-row sm:items-center sm:justify-start sm:py-4"
      >
        <ul className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          {PORTFOLIO_LINKS.map((item) => {
            const isActive = item.key === active;
            return (
              <li key={item.key}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={workTabButtonClass(isActive)}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
