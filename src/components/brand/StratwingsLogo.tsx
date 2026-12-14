"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export type StratwingsMarkTone = "dark" | "light" | "on-accent";

interface StratwingsMarkProps {
  tone?: StratwingsMarkTone;
  className?: string;
}

const MARK_TONES: Record<
  StratwingsMarkTone,
  { primaryFill: string; secondaryFill: string; secondaryOpacity: number }
> = {
  dark: { primaryFill: "#000000", secondaryFill: "#ABABAB", secondaryOpacity: 0.61 },
  light: { primaryFill: "#FFFFFF", secondaryFill: "#A9A7B2", secondaryOpacity: 0.62 },
  "on-accent": { primaryFill: "#FFFFFF", secondaryFill: "#FFFFFF", secondaryOpacity: 0.62 },
};

/**
 * Official StratWings geometric folded-S monogram (extracted from stratwings.com/assets/img/logo/logo-dark.svg).
 */
export function StratwingsMark({ tone = "dark", className }: StratwingsMarkProps) {
  const { primaryFill, secondaryFill, secondaryOpacity } = MARK_TONES[tone];

  return (
    <svg
      aria-hidden="true"
      viewBox="37.5 1 40 47.5"
      fill="none"
      className={cn("shrink-0", className)}
    >
      <path
        d="M 39.542969 22.253906 C 39.015625 20.710938 38.671875 18.945312 38.671875 17.21875 C 38.671875 15.496094 38.964844 13.832031 39.492188 12.304688 C 39.507812 12.269531 39.507812 12.238281 39.523438 12.207031 C 41.628906 6.457031 47.183594 2.222656 53.679688 2.140625 L 75.804688 2.140625 L 75.804688 32.316406 L 53.695312 32.316406 C 47.152344 32.234375 41.597656 28.066406 39.542969 22.253906 Z"
        fill={primaryFill}
      />
      <g transform="translate(38, 16)">
        <path
          d="M 37.105469 10.613281 C 37.660156 12.144531 38.035156 13.902344 38.066406 15.628906 C 38.097656 17.355469 37.832031 19.019531 37.332031 20.558594 C 37.316406 20.59375 37.316406 20.625 37.300781 20.65625 C 35.300781 26.441406 29.820312 30.773438 23.328125 30.972656 L 1.203125 31.367188 L 0.667969 1.199219 L 22.773438 0.804688 C 29.316406 0.769531 34.949219 4.835938 37.105469 10.613281 Z"
          fill={secondaryFill}
          fillOpacity={secondaryOpacity}
        />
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
 * Official StratWings geometric folded-S monogram (extracted from stratwings.com/assets/img/logo/logo-dark.svg)
 * paired with the StratWings wordmark and smooth scroll-driven compact collapse.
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
    sm: "text-lg tracking-[-0.03em]",
    md: "text-[22px] tracking-[-0.04em]",
    lg: "text-3xl sm:text-4xl tracking-[-0.04em]",
  }[size];

  return (
    <span
      className={cn(
        "inline-flex items-center font-display font-extrabold leading-none select-none",
        sizeClasses,
        tone === "dark" ? "text-ink" : "text-on-dark",
        className
      )}
    >
      {/* Official StratWings Folded-S Emblem (true vector geometry) */}
      <StratwingsMark
        tone={tone}
        className={cn(
          "transition-[width,height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          size === "sm" && "h-5 w-4",
          size === "md" && (compact ? "h-[26px] w-[22px]" : "h-[23px] w-[19px]"),
          size === "lg" && "h-8 w-7"
        )}
      />

      {/* Smooth horizontal collapse into compact monogram on scroll */}
      <AnimatePresence initial={false}>
        {!compact ? (
          <motion.span
            key="stratwings-wordmark"
            initial={prefersReducedMotion ? false : { width: 0, opacity: 0, marginLeft: 0 }}
            animate={{ width: "auto", opacity: 1, marginLeft: 8 }}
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
