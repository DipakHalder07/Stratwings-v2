"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { applyTheme, getDocumentTheme, subscribeTheme, type ThemeMode } from "@/lib/theme";
import { cn } from "@/lib/utils";

export function useThemeMode(): ThemeMode {
  return React.useSyncExternalStore(
    subscribeTheme,
    getDocumentTheme,
    (): ThemeMode => "light"
  );
}

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const theme = useThemeMode();
  const isDark = theme === "dark";

  const handleToggle = () => {
    applyTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-tl-[14px] rounded-tr-[4px] rounded-br-[14px] rounded-bl-[4px] border border-line bg-surface/80 text-ink hover:border-ink/35",
        className
      )}
    >
      {isDark ? (
        <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
      ) : (
        <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
      )}
    </button>
  );
}

