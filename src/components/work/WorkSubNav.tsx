import Link from "next/link";
import { cn } from "@/lib/utils";

export type ActivePortfolioSection =
  | "casestudy"
  | "daily-creativity"
  | "websites"
  | "videos"
  | "brand-posts";

interface WorkSubNavProps {
  active: ActivePortfolioSection;
}

const PORTFOLIO_LINKS: Array<{
  key: ActivePortfolioSection;
  label: string;
  href: string;
}> = [
  { key: "videos", label: "Videos", href: "/work/videos" },
  { key: "daily-creativity", label: "Daily Creativity", href: "/work?type=daily-creativity" },
  { key: "websites", label: "Websites", href: "/work/websites" },
  { key: "brand-posts", label: "Brand & Posts", href: "/work/brand-posts" },
  { key: "casestudy", label: "Casestudy", href: "/work" },
];

export function WorkSubNav({ active }: WorkSubNavProps) {
  return (
    <div className="relative z-[1] bg-white px-[5%]">
      <nav
        aria-label="Work type"
        className="flex flex-col gap-3 py-2 sm:flex-row sm:items-center sm:justify-end sm:py-4"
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
                    "inline-flex items-center justify-center rounded-full px-5 py-2 text-xs font-medium leading-[1.4] sm:px-5 sm:text-sm",
                    isActive
                      ? "bg-black text-white"
                      : "bg-[#F4F4F6] text-[#3F3F46] hover:bg-[#EAEAEF] hover:text-black"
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
