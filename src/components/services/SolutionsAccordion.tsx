"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface SolutionAccordionItem {
  id: string;
  title: string;
  description: string;
}

interface SolutionsAccordionProps {
  items: SolutionAccordionItem[];
}

/**
 * Schbang-matched minimal hairline accordion:
 * Smoothly expands CSS grid rows on click and rotates the trailing chevron behind motion preferences,
 * with zero hover scale or movement.
 */
export function SolutionsAccordion({ items }: SolutionsAccordionProps) {
  const [openId, setOpenId] = React.useState<string | null>(null);
  const baseId = React.useId();

  return (
    <div className="sm:px-[5%]">
      <div className="mx-auto max-w-3xl">
        <div data-gsap-children className="pt-8 sm:pt-0 sm:pb-12 xl:py-0">
          {items.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `${baseId}-${item.id}`;

            return (
              <div key={item.id}>
                <h2>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
                    className={cn(
                      "flex w-full items-center justify-between gap-6 py-4 text-left text-black cursor-pointer md:py-5",
                      idx > 0 && "border-t border-[#c2c2c2]"
                    )}
                  >
                    <span className="text-[18px] font-bold leading-[1.2] sm:leading-[1.4] md:leading-[1.5] xl:text-base xl:leading-[27px]">
                      {item.title}
                    </span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 32 32"
                      className={cn(
                        "size-7 shrink-0 self-start transition-transform duration-300 ease-out motion-reduce:transition-none md:size-8",
                        isOpen && "rotate-180"
                      )}
                    >
                      <path
                        fill="currentColor"
                        fillRule="evenodd"
                        d="M16.5303 20.884C16.2374 21.1769 15.7625 21.1769 15.4696 20.884L7.82315 13.2375C7.53025 12.9446 7.53025 12.4698 7.82315 12.1769L8.1767 11.8233C8.46959 11.5304 8.94447 11.5304 9.23736 11.8233L15.9999 18.5859L22.7625 11.8233C23.0554 11.5304 23.5303 11.5304 23.8231 11.8233L24.1767 12.1769C24.4696 12.4698 24.4696 12.9446 24.1767 13.2375L16.5303 20.884Z"
                      />
                    </svg>
                  </button>
                </h2>

                <div
                  id={panelId}
                  aria-hidden={!isOpen}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="pb-5 md:pb-6">
                      <p className="text-base leading-[1.4] text-black sm:text-sm sm:leading-[1.55]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

