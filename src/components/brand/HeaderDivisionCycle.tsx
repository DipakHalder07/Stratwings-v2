"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const DIVISIONS = ["Brands", "Studio", "Reels", "Tech"];

export function HeaderDivisionCycle({ className }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % DIVISIONS.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex items-center text-[14.5px] font-bold leading-none tracking-[-0.01em] text-black [font-family:var(--font-division)]",
        className
      )}
    >
      <span className="mr-0.5 text-[15px] leading-none text-black">.</span>
      <span className="relative inline-flex h-4 w-[54px] items-center overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={DIVISIONS[index]}
            initial={prefersReducedMotion ? false : { y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { y: -12, opacity: 0 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex items-center leading-none text-black"
          >
            {DIVISIONS[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}
