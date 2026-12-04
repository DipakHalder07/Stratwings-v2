import * as React from "react";
import { cn } from "@/lib/utils";

interface ElongatedArrowProps {
  className?: string;
}

/**
 * Signature editorial hairline elongated arrow.
 */
export function ElongatedArrow({ className }: ElongatedArrowProps) {
  return (
    <span
      aria-hidden="true"
      className={cn("relative inline-flex items-center shrink-0", className)}
    >
      <span className="block h-[1.4px] w-5 bg-current" />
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

