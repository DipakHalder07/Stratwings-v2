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

export function WorkSubNav({ active }: WorkSubNavProps) {
  return (
    <div className="relative z-[1] bg-white px-[5%]">
      <nav
        aria-label="Work type"
        className="flex flex-col gap-3 py-2 sm:flex-row sm:items-center sm:justify-between sm:py-4"
      >
        <ul className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          {PORTFOLIO_LINKS.map((item) => {
            const isActive = item.key === active;
            return (
              <li key={item.key}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "inline-flex items-center justify-center rounded-full px-5 py-2 text-xs font-medium uppercase tracking-[0.04em] leading-[1.4] sm:px-5 sm:text-[13px]",
                    isActive
                      ? "bg-[#2257EB] text-white"
                      : "border border-black/12 bg-white text-black hover:border-black/40"
                  )}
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
