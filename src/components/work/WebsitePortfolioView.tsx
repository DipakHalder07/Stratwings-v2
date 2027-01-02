import Link from "next/link";
import { ArrowUpRight, FileText, Lock } from "lucide-react";
import type { WebsitePortfolioItem } from "@data/portfolios";
import { cn } from "@/lib/utils";
import { WebsiteScrollPreview } from "@/components/work/WebsiteScrollPreview";

interface WebsitePortfolioViewProps {
  items: WebsitePortfolioItem[];
}

const ICON_LINK_CLASS =
  "inline-flex size-11 items-center justify-center text-black hover:text-accent-ink";

function BrowserFrame({ item, priority }: { item: WebsitePortfolioItem; priority: boolean }) {
  return (
    <div
      data-theme-fixed
      className="overflow-hidden rounded-[10px] border border-black/10 bg-white shadow-[0_24px_48px_-24px_rgba(14,14,17,0.35)] sm:rounded-[12px]"
    >
      <div className="flex items-center gap-3 border-b border-black/10 bg-white px-3 py-2 sm:px-4 sm:py-2.5">
        <div className="flex w-12 items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#FF5F57]" />
          <span className="size-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="size-2.5 rounded-full bg-[#28C840]" />
        </div>
        <span className="mx-auto flex max-w-[70%] min-w-0 items-center gap-1.5 rounded-md bg-[#F4F4F5] px-3 py-1 text-[11px] font-medium text-ink-secondary">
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
      className="container-editorial relative z-[1] bg-white pt-8 pb-16 md:pb-24"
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

              <div
                className={cn(
                  "mt-4 flex items-start justify-between gap-4",
                  featured && "lg:col-span-4 lg:mt-0"
                )}
              >
                <div>
                  <h2 className="font-display text-[17px] leading-[1.3] font-medium tracking-[-0.02em] text-ink sm:text-2xl">
                    {item.brand}
                  </h2>
                  <p className="mt-0.5 text-[13px] text-ink-secondary sm:mt-1 sm:text-[15px]">{item.title}</p>
                </div>

                <div className="-mt-1.5 -mr-2.5 flex shrink-0">
                  {item.caseStudyHref ? (
                    <Link
                      href={item.caseStudyHref}
                      aria-label={`View the ${item.brand} case study`}
                      title="View case study"
                      className={ICON_LINK_CLASS}
                    >
                      <FileText className="size-[22px]" strokeWidth={1.75} aria-hidden="true" />
                    </Link>
                  ) : null}
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit the ${item.brand} website (opens in a new tab)`}
                    title="Visit website"
                    className={ICON_LINK_CLASS}
                  >
                    <ArrowUpRight className="size-6" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
