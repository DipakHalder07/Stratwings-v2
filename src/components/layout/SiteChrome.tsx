"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

interface SiteChromeProps {
  announcement: React.ReactNode;
  header: React.ReactNode;
  footer: React.ReactNode;
  floatingWidget: React.ReactNode;
  children: React.ReactNode;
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
      <main id="main-content" className="flex-1 bg-white">
        {children}
      </main>
      {footer}
      {floatingWidget}
    </>
  );
}

