import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";
import type { WebsitePortfolioItem } from "@data/portfolios";
import { cn } from "@/lib/utils";
import { WebsiteScrollPreview } from "@/components/work/WebsiteScrollPreview";

interface WebsitePortfolioViewProps {
  items: WebsitePortfolioItem[];
}

const BUTTON_CLASS =
  "inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border px-5 text-sm font-medium";

function BrowserFrame({ item, priority }: { item: WebsitePortfolioItem; priority: boolean }) {
  return (
    <div className="overflow-hidden rounded-[10px] border border-black/10 bg-white shadow-[0_24px_48px_-24px_rgba(14,14,17,0.35)] sm:rounded-[12px]">
      <div className="flex items-center gap-3 border-b border-black/10 bg-white px-3 py-2 sm:px-4 sm:py-2.5">
        <div className="flex w-12 items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#FF5F57]" />
          <span className="size-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="size-2.5 rounded-full bg-[#28C840]" />
        </div>
        <span className="mx-auto flex max-w-[70%] min-w-0 items-center gap-1.5 rounded-md bg-[#F4F4F5] px-3 py-1 text-[11px] font-medium text-black/70">
          <Lock className="size-3 shrink-0" aria-hidden="true" />
          <span className="truncate">{item.domain}</span>
        </span>
        <span className="hidden w-12 sm:block" aria-hidden="true" />
      </div>
      <WebsiteScrollPreview item={item} priority={priority} />
    </div>
  );
}

export function WebsitePortfolioView({ items }: WebsitePortfolioViewProps) {
  return (
    <section
      aria-label="Website showcase portfolio"
      className="relative z-[1] bg-white px-[5%] pt-8 pb-16 md:pb-24"
    >
      <ul className="grid grid-cols-1 gap-x-6 gap-y-12 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-16">
        {items.map((item, idx) => {
          // An odd count would leave an empty cell, so the first site becomes a full-width feature
          const featured = idx === 0 && items.length % 2 === 1;

          return (
            <li
              data-gsap-stagger-item
              key={item.id}
              className={cn(
                "flex flex-col",
                featured && "lg:col-span-2 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10"
              )}
            >
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit the ${item.brand} website (opens in a new tab)`}
                className={cn(
                  "group/site block rounded-[16px] p-4 sm:rounded-[20px] sm:p-8 lg:p-7 xl:p-10",
                  featured && "lg:col-span-8"
                )}
                style={{ backgroundColor: item.stageColor }}
              >
                <BrowserFrame item={item} priority={idx < 2} />
              </a>

              <div className={cn("mt-5 flex flex-1 flex-col", featured && "lg:col-span-4 lg:mt-0")}>
                <h2 className="text-xl leading-[1.3] font-bold text-black sm:text-2xl">
                  {item.brand}
                </h2>
                <p className="mt-1 text-[15px] font-medium text-black">{item.title}</p>
                <p className="mt-2 max-w-[60ch] text-[15px] leading-[1.6] text-[#444444]">
                  {item.summary}
                </p>
                <p className="mt-2 text-[13px] text-[#666666]">{item.stack}</p>

                <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${BUTTON_CLASS} border-[#2B2B31] bg-gradient-to-b from-[#2B2B31] to-[#111114] text-white hover:from-[#36363D] hover:to-[#18181D]`}
                  >
                    Visit Website
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                  <Link
                    href={item.caseStudyHref ?? "/contact?service=website-design-development"}
                    className={`${BUTTON_CLASS} border-black/20 bg-white text-black hover:border-black`}
                  >
                    {item.caseStudyHref ? "View Case Study" : "Build a Similar Site"}
                  </Link>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
