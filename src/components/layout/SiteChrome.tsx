"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { getGsap } from "@/lib/gsap";

interface SiteChromeProps {
  announcement: React.ReactNode;
  header: React.ReactNode;
  footer: React.ReactNode;
  floatingWidget: React.ReactNode;
  children: React.ReactNode;
}

function PageContentShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const mainRef = React.useRef<HTMLElement>(null);
  const isFirstRenderRef = React.useRef(true);

  React.useEffect(() => {
    // Skip animation on initial load so SSR hero paints instantaneously
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }

    const main = mainRef.current;
    if (!main) return;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tween = gsap.fromTo(
        main,
        { opacity: 0.7 },
        {
          opacity: 1,
          duration: 0.28,
          ease: "power2.out",
          clearProps: "opacity",
        }
      );
      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [pathname]);

  return (
    <main ref={mainRef} id="main-content" className="flex-1 bg-white">
      {children}
    </main>
  );
}

export function SiteChrome({
  announcement,
  header,
  footer,
  floatingWidget,
  children,
}: SiteChromeProps) {
  const pathname = usePathname();
  const isDashboard = pathname.startsWith("/dashboard");

  if (isDashboard) {
    return (
      <main id="main-content" className="min-h-screen flex-1 bg-[#F8F9FB]">
        {children}
      </main>
    );
  }

  return (
    <>
      {announcement}
      {header}
      <PageContentShell>{children}</PageContentShell>
      {footer}
      {floatingWidget}
    </>
  );
}
