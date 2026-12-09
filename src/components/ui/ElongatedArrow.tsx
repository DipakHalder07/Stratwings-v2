import * as React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ElongatedArrowProps {
  className?: string;
}

/**
 * Standard compact directional arrow icon matching Stratwings primary buttons.
 */
export function ElongatedArrow({ className }: ElongatedArrowProps) {
  return <ArrowRight aria-hidden="true" className={cn("h-4 w-4 shrink-0", className)} />;
}
