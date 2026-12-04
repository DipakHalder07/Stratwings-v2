"use client";

import * as React from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}

function formatNumber(num: number, decimals: number): string {
  return num.toLocaleString("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function Counter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 1.4,
  className,
}: CounterProps) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [animatedValue, setAnimatedValue] = React.useState<number | null>(null);

  React.useEffect(() => {
    if (!inView || prefersReducedMotion) return;

    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setAnimatedValue(latest);
      },
    });

    return () => controls.stop();
  }, [inView, prefersReducedMotion, value, duration]);

  const currentNumber =
    prefersReducedMotion || animatedValue === null ? value : animatedValue;

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {formatNumber(currentNumber, decimals)}
      {suffix}
    </span>
  );
}
