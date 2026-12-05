"use client";

import * as React from "react";
import Link from "next/link";
import type { ServiceDetail } from "@/types/service";
import type { ServiceSlug } from "@/types/common";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";

interface ServicesSectionProps {
  services: ServiceDetail[];
}

interface ServiceDisplayMeta {
  lines: [string, string];
  accentBg: string;
}

const SERVICE_COLUMN_META: Record<ServiceSlug, ServiceDisplayMeta> = {
  "social-media-marketing": {
    lines: ["Social Media", "Marketing"],
    accentBg: "#fe6427",
  },
  "website-design-development": {
    lines: ["Web Design &", "Development"],
    accentBg: "#01d5f2",
  },
  seo: {
    lines: ["Search Engine", "Optimization"],
    accentBg: "#43ef18",
  },
  "paid-ads-ppc": {
    lines: ["Paid Ads", "& Media"],
    accentBg: "#efb9e2",
  },
  "branding-identity": {
    lines: ["Branding &", "Identity"],
    accentBg: "#fde325",
  },
  "content-marketing": {
    lines: ["Content", "Production"],
    accentBg: "#01d5f2",
  },
  "email-marketing-automation": {
    lines: ["Email &", "Automation"],
    accentBg: "#43ef18",
  },
  "analytics-reporting": {
    lines: ["Analytics &", "Reporting"],
    accentBg: "#fe6427",
  },
};

/**
 * Full-bleed Schbang-matched Services showcase:
 * - Mobile/Tablet (<1024px): crisp stacked hairline rows in high-contrast ink.
 * - Desktop (>=1024px): 100vh horizontal multi-column track smoothly driven by
 *   cursor X position (matching Schbang's left-to-right mouse glide curve) and
 *   trackpad horizontal wheel, with rainbow column fills + "View More" cursor pill.
 */
export function ServicesSection({ services }: ServicesSectionProps) {
  const sectionRef = React.useRef<HTMLElement>(null);
  const trackRef = React.useRef<HTMLUListElement>(null);

  const currentXRef = React.useRef(0);
  const targetXRef = React.useRef(0);
  const rafIdRef = React.useRef<number>(0);

  const startGlideLoop = React.useCallback(() => {
    if (rafIdRef.current) return;

    const tick = () => {
      const track = trackRef.current;
      if (!track) {
        rafIdRef.current = 0;
        return;
      }

      const diff = targetXRef.current - currentXRef.current;
      if (Math.abs(diff) < 0.35) {
        currentXRef.current = targetXRef.current;
        track.style.transform = `translate3d(${currentXRef.current}px, 0, 0)`;
        rafIdRef.current = 0;
        return;
      }

      currentXRef.current += diff * 0.1;
      track.style.transform = `translate3d(${currentXRef.current}px, 0, 0)`;
      rafIdRef.current = requestAnimationFrame(tick);
    };

    rafIdRef.current = requestAnimationFrame(tick);
  }, []);

  React.useEffect(() => {
    const onResize = () => {
      if (window.innerWidth < 1024) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
        currentXRef.current = 0;
        targetXRef.current = 0;
        if (trackRef.current) {
          trackRef.current.style.transform = "";
        }
        return;
      }
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;
      const maxPan = Math.max(0, track.scrollWidth - section.clientWidth);
      targetXRef.current = Math.max(-maxPan, Math.min(0, targetXRef.current));
      currentXRef.current = Math.max(-maxPan, Math.min(0, currentXRef.current));
      track.style.transform = `translate3d(${currentXRef.current}px, 0, 0)`;
    };

    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(rafIdRef.current);
    };
  }, []);

  const updateTargetX = React.useCallback(
    (nextX: number) => {
      const track = trackRef.current;
      if (!track || window.innerWidth < 1024) return;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      targetXRef.current = nextX;
      if (reducedMotion) {
        currentXRef.current = nextX;
        track.style.transform = `translate3d(${nextX}px, 0, 0)`;
        return;
      }
      startGlideLoop();
    },
    [startGlideLoop]
  );

  const handleMouseMove = React.useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (window.innerWidth < 1024) return;
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const maxPan = Math.max(0, track.scrollWidth - section.clientWidth);
      if (maxPan <= 0) return;

      const rect = section.getBoundingClientRect();
      const rawRatio = (e.clientX - rect.left) / Math.max(1, rect.width);
      // Match Schbang's 10% left settling zone -> linear sweep to 94% right edge
      const normalized = Math.min(1, Math.max(0, (rawRatio - 0.1) / 0.84));
      updateTargetX(-normalized * maxPan);
    },
    [updateTargetX]
  );

  const handleWheel = React.useCallback(
    (e: React.WheelEvent<HTMLElement>) => {
      if (window.innerWidth < 1024) return;
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;

      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const maxPan = Math.max(0, track.scrollWidth - section.clientWidth);
      if (maxPan <= 0) return;

      const nextX = Math.max(-maxPan, Math.min(0, targetXRef.current - e.deltaX));
      updateTargetX(nextX);
    },
    [updateTargetX]
  );

  const handleColumnFocus = React.useCallback(
    (index: number) => {
      if (window.innerWidth < 1024) return;
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const item = track.children[index] as HTMLElement | undefined;
      if (!item) return;

      const maxPan = Math.max(0, track.scrollWidth - section.clientWidth);
      const idealLeft =
        item.offsetLeft - section.clientWidth / 2 + item.clientWidth / 2;
      const clampedPan = Math.min(maxPan, Math.max(0, idealLeft));
      updateTargetX(-clampedPan);
    },
    [updateTargetX]
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Our Services"
      onMouseMove={handleMouseMove}
      onWheel={handleWheel}
      className="relative z-[1] border-t border-[#D4D8DD]/55 bg-white lg:h-screen lg:overflow-hidden [@media(hover:none)]:lg:overflow-x-auto"
    >
      <ul
        ref={trackRef}
        className="flex flex-col will-change-transform max-lg:!transform-none lg:h-full lg:w-max lg:flex-row lg:overflow-visible"
      >
        {services.map((service, index) => {
          const meta = SERVICE_COLUMN_META[service.slug];
          const [line1, line2] = meta?.lines ?? [service.shortTitle, ""];
          const accentBg = meta?.accentBg ?? "#fe6427";

          return (
            <li
              key={service.slug}
              className="border-b border-[#D4D8DD]/55 last:border-b-0 lg:h-full lg:w-[26vw] lg:min-w-[340px] lg:shrink-0 lg:border-r lg:border-b-0"
            >
              <Link
                href={`/services/${service.slug}`}
                data-cursor-text="View More"
                aria-label={`Explore ${service.title}`}
                onFocus={() => handleColumnFocus(index)}
                style={{ "--svc-bg": accentBg } as React.CSSProperties}
                className="group flex h-full flex-col items-center gap-5 bg-white px-6 py-14 text-center focus-visible:bg-[var(--svc-bg)] focus-visible:outline-none lg:justify-start lg:pt-[22vh] lg:hover:bg-[var(--svc-bg)]"
              >
                <h2 className="font-display text-[34px] font-semibold leading-[1.22] tracking-[-0.02em] text-ink lg:text-[38px] xl:text-[42px] xl:leading-[1.25] lg:text-[#D4D8DD] lg:group-hover:text-white lg:group-focus-visible:text-white">
                  {line1}
                  {line2 ? (
                    <>
                      <br />
                      {line2}
                    </>
                  ) : null}
                </h2>

                <p className="max-w-md text-sm font-medium leading-[1.45] text-[#333333] lg:min-h-[19vh] lg:px-6 lg:text-base lg:text-white lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
                  {service.shortSummary}
                </p>

                <span
                  aria-hidden="true"
                  className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#D4D8DD] bg-white text-ink lg:h-[76px] lg:w-[76px] lg:group-hover:border-white lg:group-focus-visible:border-white"
                >
                  <ElongatedArrow />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
