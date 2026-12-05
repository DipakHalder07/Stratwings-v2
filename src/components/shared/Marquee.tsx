import * as React from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: React.ReactNode;
  reverse?: boolean;
  pauseOnHover?: boolean;
  durationSeconds?: number;
  className?: string;
  trackClassName?: string;
  ariaLabel?: string;
}

export function Marquee({
  children,
  reverse = false,
  pauseOnHover = true,
  durationSeconds = 32,
  className,
  trackClassName,
  ariaLabel,
}: MarqueeProps) {
  return (
    <div
      role={ariaLabel ? "region" : undefined}
      aria-label={ariaLabel}
      className={cn(
        "relative flex w-full overflow-hidden select-none",
        pauseOnHover && "marquee-pause",
        className
      )}
      style={{ "--marquee-duration": `${durationSeconds}s` } as React.CSSProperties}
    >
      <div
        className={cn(
          "flex w-max shrink-0 items-center",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
          trackClassName
        )}
      >
        <div className="flex shrink-0 items-center gap-[30px] pr-[30px]">
          {children}
        </div>
        <div
          aria-hidden="true"
          className="flex shrink-0 items-center gap-[30px] pr-[30px]"
        >
          {children}
        </div>
      </div>
    </div>
  );
}

