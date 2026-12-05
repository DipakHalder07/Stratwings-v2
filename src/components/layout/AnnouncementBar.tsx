"use client";

import * as React from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

interface AnnouncementBarProps {
  monthLabel: string;
  href: string;
}

export function AnnouncementBar({ monthLabel, href }: AnnouncementBarProps) {
  const [dismissed, setDismissed] = React.useState(false);

  const shortMonth = monthLabel.split(" ")[0] || monthLabel;

  return (
    <aside
      aria-label="Latest agency update"
      className={cn(
        "relative z-50 grid bg-[#000000] text-white transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        dismissed ? "pointer-events-none grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"
      )}
    >
      <div className="min-h-0 overflow-hidden">
        <div className="relative flex min-h-9 items-center px-10 lg:px-12">
          <Link
            href={href}
            onClick={() =>
              trackEvent("cta_click", {
                location: "announcement_bar",
                target: href,
              })
            }
            className="flex min-w-0 flex-1 items-center justify-center gap-1.5 text-[12px] sm:text-[13px]"
          >
            <span className="truncate font-normal text-white">
              The Best of What We&apos;ve Been Up To In {shortMonth}.
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 font-normal text-[#FF4D1C]">
              <span>Check it out here.</span>
              <svg
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
                className="h-4 w-4 shrink-0"
              >
                <circle cx="9" cy="9" r="7.5" stroke="currentColor" strokeWidth="1.2" />
                <path
                  d="M6.25 9H11.5M11.5 9L9.25 6.75M11.5 9L9.25 11.25"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss announcement"
            className="absolute right-3 p-1 text-white/75 hover:text-white lg:right-5 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  );
}
