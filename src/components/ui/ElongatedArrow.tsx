import * as React from "react";
import { cn } from "@/lib/utils";

interface ElongatedArrowProps {
  className?: string;
  /** Default shaft width class (e.g. w-5); expands on parent `.group` hover */
  expanded?: boolean;
}

/**
 * Signature editorial hairline elongated arrow matching the header Contact Us CTA.
 * Expands smoothly when nested inside any parent with `group`.
 */
export function ElongatedArrow({ className }: ElongatedArrowProps) {
  return (
    <span
      aria-hidden="true"
      className={cn("relative inline-flex items-center shrink-0", className)}
    >
      <span className="block h-[1.4px] w-5 bg-current transition-all duration-300 ease-out group-hover:w-8" />
      <svg
        viewBox="0 0 8 10"
        fill="none"
        className="-ml-[3px] h-2.5 w-2 shrink-0"
      >
        <path
          d="M1 1.25L6.25 5L1 8.75"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

