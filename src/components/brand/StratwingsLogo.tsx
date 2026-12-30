"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export type StratwingsMarkTone = "dark" | "light" | "on-accent" | "mono";

interface StratwingsMarkProps {
  tone?: StratwingsMarkTone;
  className?: string;
}

const TOP_WING_PATH =
  "M 39.542969 22.253906 C 39.015625 20.710938 38.671875 18.945312 38.671875 17.21875 C 38.671875 15.496094 38.964844 13.832031 39.492188 12.304688 C 39.507812 12.269531 39.507812 12.238281 39.523438 12.207031 C 41.628906 6.457031 47.183594 2.222656 53.679688 2.140625 L 75.804688 2.140625 L 75.804688 32.316406 L 53.695312 32.316406 C 47.152344 32.234375 41.597656 28.066406 39.542969 22.253906 Z";

const BOTTOM_WING_PATH =
  "M 37.105469 10.613281 C 37.660156 12.144531 38.035156 13.902344 38.066406 15.628906 C 38.097656 17.355469 37.832031 19.019531 37.332031 20.558594 C 37.316406 20.59375 37.316406 20.625 37.300781 20.65625 C 35.300781 26.441406 29.820312 30.773438 23.328125 30.972656 L 1.203125 31.367188 L 0.667969 1.199219 L 22.773438 0.804688 C 29.316406 0.769531 34.949219 4.835938 37.105469 10.613281 Z";

const MARK_TONES: Record<
  Exclude<StratwingsMarkTone, "mono">,
  {
    top: [string, string];
    center: [string, string];
    bottom: [string, string];
  }
> = {
  dark: {
    top: ["#06102B", "#0F2460"],
    center: ["#1540C8", "#2563EB"],
    bottom: ["#60B6FF", "#93D5FF"],
  },
  light: {
    top: ["#0F2460", "#1D4ED8"],
    center: ["#2563EB", "#3B82F6"],
    bottom: ["#7DD3FC", "#BAE6FD"],
  },
  "on-accent": {
    top: ["#06102B", "#0F2460"],
    center: ["#38BDF8", "#60A5FA"],
    bottom: ["#DBEAFE", "#FFFFFF"],
  },
};

/**
 * StratWings geometric folded-S monogram:
 * deep midnight-cobalt top wing, rich royal-blue center overlap, luminous sky-blue bottom wing
 * (or classic monochrome black/translucent grey when `tone="mono"`).
 */
export function StratwingsMark({ tone = "dark", className }: StratwingsMarkProps) {
  const uid = React.useId();

  if (tone === "mono") {
    return (
      <svg
        aria-hidden="true"
        viewBox="37.5 1 40 47.5"
        fill="none"
        className={cn("shrink-0", className)}
      >
        <path d={TOP_WING_PATH} fill="#000000" />
        <g transform="translate(38, 16)">
          <path d={BOTTOM_WING_PATH} fill="#ABABAB" fillOpacity={0.61} />
        </g>
      </svg>
    );
  }

  const clipId = `${uid}-clip`;
  const topGradId = `${uid}-top`;
  const centerGradId = `${uid}-center`;
  const bottomGradId = `${uid}-bottom`;
  const palette = MARK_TONES[tone];

  return (
    <svg
      aria-hidden="true"
      viewBox="37.5 1 40 47.5"
      fill="none"
      className={cn("shrink-0", className)}
    >
      <defs>
        <clipPath id={clipId}>
          <path d={TOP_WING_PATH} />
        </clipPath>
        <linearGradient id={topGradId} x1="38" y1="2" x2="76" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.top[0]} />
          <stop offset="100%" stopColor={palette.top[1]} />
        </linearGradient>
        <linearGradient id={centerGradId} x1="0" y1="0" x2="38" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.center[0]} />
          <stop offset="100%" stopColor={palette.center[1]} />
        </linearGradient>
        <linearGradient id={bottomGradId} x1="0" y1="8" x2="38" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.bottom[0]} />
          <stop offset="100%" stopColor={palette.bottom[1]} />
        </linearGradient>
      </defs>

      {/* Top wing — deep midnight cobalt */}
      <path d={TOP_WING_PATH} fill={`url(#${topGradId})`} />

      {/* Bottom wing — luminous sky azure */}
      <g transform="translate(38, 16)">
        <path d={BOTTOM_WING_PATH} fill={`url(#${bottomGradId})`} />
      </g>

      {/* Exact center intersection — rich royal blue */}
      <g clipPath={`url(#${clipId})`}>
        <g transform="translate(38, 16)">
          <path d={BOTTOM_WING_PATH} fill={`url(#${centerGradId})`} />
        </g>
      </g>
    </svg>
  );
}

interface StratwingsLogoProps {
  tone?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  showDot?: boolean;
  compact?: boolean;
  className?: string;
}

/**
 * StratWings geometric folded-S monogram paired with the wordmark
 * and smooth scroll-driven compact collapse.
 */
export function StratwingsLogo({
  tone = "dark",
  size = "md",
  showDot = true,
  compact = false,
  className,
}: StratwingsLogoProps) {
  const prefersReducedMotion = useReducedMotion();

  const sizeClasses = {
    sm: "text-[20px] tracking-[-0.04em]",
    md: "text-[24px] sm:text-[26px] tracking-[-0.045em]",
    lg: "text-[34px] sm:text-[42px] tracking-[-0.045em]",
  }[size];

  const wordmarkGap = size === "sm" ? 8 : size === "lg" ? 12 : 10;

  return (
    <span
      className={cn(
        "inline-flex items-center font-display font-bold leading-none select-none",
        sizeClasses,
        tone === "dark" ? "text-ink" : "text-on-dark",
        className
      )}
    >
      <StratwingsMark
        tone={tone}
        className={cn(
          "transition-[width,height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          size === "sm" && "h-6 w-5",
          size === "md" && (compact ? "h-[30px] w-[26px]" : "h-[28px] w-[24px]"),
          size === "lg" && "h-10 w-[34px]"
        )}
      />

      <AnimatePresence initial={false}>
        {!compact ? (
          <motion.span
            key="stratwings-wordmark"
            initial={prefersReducedMotion ? false : { width: 0, opacity: 0, marginLeft: 0 }}
            animate={{ width: "auto", opacity: 1, marginLeft: wordmarkGap }}
            exit={prefersReducedMotion ? undefined : { width: 0, opacity: 0, marginLeft: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block overflow-hidden whitespace-nowrap"
          >
            StratWings
            {showDot ? (
              <span className="text-accent" aria-hidden="true">
                .
              </span>
            ) : null}
          </motion.span>
        ) : null}
      </AnimatePresence>
    </span>
  );
}
