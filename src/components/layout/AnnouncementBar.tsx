"use client";

import * as React from "react";
import Link from "next/link";
import { CircleArrowRight, Sparkles, X } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

interface AnnouncementBarProps {
  monthLabel: string;
  href: string;
}

export function AnnouncementBar({ monthLabel, href }: AnnouncementBarProps) {
  const [dismissed, setDismissed] = React.useState(false);

  if (dismissed) return null;

  // Keep announcement concise and centered like the reference bar (e.g., "November")
  const shortMonth = monthLabel.split(" ")[0] || monthLabel;

  return (
    <div
      role="region"
      aria-label="Latest agency update"
      className="relative z-50 bg-[#000000] text-white"
    >
      <div className="mx-auto flex h-9 w-full items-center justify-between gap-3 px-4 sm:px-8 lg:px-[72px] text-[12px] sm:text-[13px]">
        <div className="hidden w-5 sm:block" aria-hidden="true" />
        <Link
          href={href}
          onClick={() =>
            trackEvent("cta_click", {
              location: "announcement_bar",
              target: href,
            })
          }
          className="group flex min-w-0 flex-1 items-center justify-center gap-1.5"
        >
          <Sparkles
            className="h-3.5 w-3.5 shrink-0 text-accent"
            aria-hidden="true"
          />
          <span className="truncate font-normal text-white/95">
            The Best of What We&apos;ve Shipped in {shortMonth}.
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 font-medium text-accent transition-opacity group-hover:opacity-85">
            <span>Check it out here.</span>
            <CircleArrowRight
              className="h-3.5 w-3.5 stroke-[1.7] transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement"
          className="shrink-0 p-1 text-white/60 transition-colors hover:text-white cursor-pointer"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
