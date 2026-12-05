"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";
import { getGsap } from "@/lib/gsap";

interface SmoothScrollContextValue {
  stopScroll: () => void;
  startScroll: () => void;
}

const SmoothScrollContext = React.createContext<SmoothScrollContextValue>({
  stopScroll: () => {},
  startScroll: () => {},
});

export function useSmoothScroll(): SmoothScrollContextValue {
  return React.useContext(SmoothScrollContext);
}

/**
 * Lightweight motion & route-scroll provider relying on native browser smooth scrolling
 * instead of JS wheel hijacking so ScrollTrigger stays 60/120fps responsive.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  React.useEffect(() => {
    const { ScrollTrigger } = getGsap();
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => window.clearTimeout(refreshId);
  }, [pathname]);

  const value = React.useMemo<SmoothScrollContextValue>(
    () => ({
      stopScroll: () => {
        document.documentElement.style.overflow = "hidden";
      },
      startScroll: () => {
        document.documentElement.style.overflow = "";
      },
    }),
    []
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </SmoothScrollContext.Provider>
  );
}
