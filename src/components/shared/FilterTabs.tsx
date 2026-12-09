"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface FilterTabOption {
  value: string;
  label: string;
  count?: number;
}

interface FilterTabsProps {
  options: FilterTabOption[];
  value?: string;
  onChange?: (value: string) => void;
  queryParam?: string;
  defaultValue?: string;
  layoutId?: string;
  tone?: "light" | "dark";
  ariaLabel?: string;
  className?: string;
}

export function FilterTabs({
  options,
  value,
  onChange,
  queryParam,
  defaultValue = "all",
  layoutId = "filter-tabs-pill",
  tone = "light",
  ariaLabel = "Filter items",
  className,
}: FilterTabsProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeValue = queryParam
    ? searchParams.get(queryParam) || defaultValue
    : value ?? defaultValue;

  const handleSelect = (nextValue: string) => {
    if (queryParam) {
      const params = new URLSearchParams(searchParams.toString());
      if (nextValue === defaultValue) {
        params.delete(queryParam);
      } else {
        params.set(queryParam, nextValue);
      }
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    }
    onChange?.(nextValue);
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar sm:flex-wrap sm:overflow-visible sm:pb-0",
        className
      )}
    >
      {options.map((option) => {
        const isActive = activeValue === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => handleSelect(option.value)}
            className={cn(
              "relative inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-[10px] px-4 py-2 text-sm font-medium cursor-pointer",
              tone === "dark"
                ? isActive
                  ? "text-white"
                  : "border border-line-dark text-on-dark-muted hover:border-on-dark/40 hover:text-on-dark"
                : isActive
                  ? "text-on-dark"
                  : "border border-line bg-surface text-ink-secondary hover:border-ink/40 hover:text-ink"
            )}
          >
            {isActive ? (
              <motion.span
                layoutId={layoutId}
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className={cn(
                  "absolute inset-0 rounded-[10px]",
                  tone === "dark"
                    ? "bg-accent"
                    : "border border-[#2B2B31] bg-gradient-to-b from-[#2B2B31] to-[#111114] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(0,0,0,0.48)]"
                )}
              />
            ) : null}
            <span className="relative z-10">{option.label}</span>
            {typeof option.count === "number" ? (
              <span
                className={cn(
                  "relative z-10 text-xs tabular-nums",
                  isActive
                    ? tone === "dark"
                      ? "text-white/80"
                      : "text-on-dark/70"
                    : "opacity-65"
                )}
              >
                {option.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

