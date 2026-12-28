"use client";

import * as React from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { hideAnnouncement, rememberAnnouncementDismissed } from "@/lib/announcement";
import { cn } from "@/lib/utils";

const CLOSE_DURATION_MS = 500;

interface AnnouncementBarProps {
  monthLabel: string;
  href: string;
}

export function AnnouncementBar({ monthLabel, href }: AnnouncementBarProps) {
  const [dismissed, setDismissed] = React.useState(false);

  const handleDismiss = () => {
    setDismissed(true);
    rememberAnnouncementDismissed(monthLabel);
    window.setTimeout(hideAnnouncement, CLOSE_DURATION_MS);
  };

  const shortMonth = monthLabel.split(" ")[0] || monthLabel;

  return (
    <aside
      aria-label="Latest agency update"
      className={cn(
        "announcement-bar relative z-50 grid bg-[#000000] text-white transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        dismissed ? "pointer-events-none grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"
      )}
    >
      <div className="min-h-0 overflow-hidden">
        <div className="relative flex min-h-9 items-center pl-3.5 pr-9 sm:px-10 lg:px-12">
          <Link
            href={href}
            className="flex min-w-0 flex-1 items-center justify-center gap-1.5 text-[11.5px] sm:text-[13px]"
          >
            <span className="truncate font-normal text-white">
              <span className="sm:hidden">What We&apos;ve Been Up To In {shortMonth}.</span>
              <span className="hidden sm:inline">
                The Best of What We&apos;ve Been Up To In {shortMonth}.
              </span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 font-normal text-[#5B87FF]">
              <span className="sm:hidden">See highlights</span>
              <span className="hidden sm:inline">Check it out here.</span>
              <svg
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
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
            onClick={handleDismiss}
            aria-label="Dismiss announcement"
            className="absolute right-1.5 inline-flex h-8 w-8 items-center justify-center text-white/75 hover:text-white lg:right-4 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  );
}
