"use client";

import * as React from "react";
import type { PartnerSpotlightItem } from "@data/home";
import { cn } from "@/lib/utils";

interface PartnersSectionProps {
  partners: PartnerSpotlightItem[];
}

function PartnerBadgeSvg({ id }: { id: string }) {
  switch (id) {
    case "meta":
      return (
        <svg viewBox="0 0 160 64" fill="none" className="h-14 w-auto" aria-hidden="true">
          <path
            d="M42 38 C31 38 25 29 29 21 C33 13 43 13 50 22 L54 27 L58 22 C65 13 75 13 79 21 C83 29 77 38 66 38 C60 38 56 34 54 30 C52 34 48 38 42 38 Z"
            stroke="#0081FB"
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          <text
            x="92"
            y="36"
            fill="#0E0E11"
            className="font-display text-[20px] font-bold tracking-[-0.02em]"
          >
            Meta
          </text>
        </svg>
      );

    case "google":
      return (
        <svg viewBox="0 0 140 64" fill="none" className="h-14 w-auto" aria-hidden="true">
          <rect
            x="45"
            y="8"
            width="50"
            height="48"
            rx="4"
            fill="#FFFFFF"
            stroke="#E4E4E7"
            strokeWidth="1.5"
          />
          <path
            d="M78.5 29.2 C78.5 28.5 78.4 27.8 78.3 27.2 H70 V30.9 H74.8 C74.6 32.1 73.9 33.1 72.9 33.8 V36.2 H75.9 C77.6 34.6 78.5 32.2 78.5 29.2 Z"
            fill="#4285F4"
          />
          <path
            d="M70 38 C72.4 38 74.4 37.2 75.9 35.8 L73 33.6 C72.2 34.1 71.2 34.5 70 34.5 C67.7 34.5 65.8 33 65.1 30.9 H62.1 V33.2 C63.6 36.1 66.6 38 70 38 Z"
            fill="#34A853"
          />
          <path
            d="M65.1 30.9 C64.9 30.4 64.8 29.8 64.8 29.2 C64.8 28.6 64.9 28 65.1 27.5 V25.2 H62.1 C61.5 26.4 61.1 27.8 61.1 29.2 C61.1 30.6 61.5 32 62.1 33.2 L65.1 30.9 Z"
            fill="#FBBC05"
          />
          <path
            d="M70 23.9 C71.3 23.9 72.5 24.4 73.4 25.2 L76 22.7 C74.4 21.2 72.4 20.4 70 20.4 C66.6 20.4 63.6 22.3 62.1 25.2 L65.1 27.5 C65.8 25.4 67.7 23.9 70 23.9 Z"
            fill="#EA4335"
          />
          <rect x="45" y="45" width="50" height="11" fill="#71717A" />
          <text
            x="70"
            y="52.5"
            textAnchor="middle"
            fill="#FFFFFF"
            className="font-sans text-[5.5px] font-bold tracking-[0.14em]"
          >
            PREMIER PARTNER
          </text>
        </svg>
      );

    case "shopify":
      return (
        <svg viewBox="0 0 160 64" fill="none" className="h-14 w-auto" aria-hidden="true">
          <path
            d="M42 20 L58 18 L61 44 L38 42 Z"
            fill="#95BF47"
          />
          <path
            d="M58 18 L63 20 L65 42 L61 44 Z"
            fill="#5E8E3E"
          />
          <path
            d="M47 21 C47 16 53 15 54 20"
            stroke="#5E8E3E"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <text
            x="72"
            y="38"
            fill="#0E0E11"
            className="font-display text-[17px] font-bold italic tracking-[-0.02em]"
          >
            shopify
          </text>
        </svg>
      );

    case "vercel":
      return (
        <svg viewBox="0 0 160 64" fill="none" className="h-14 w-auto" aria-hidden="true">
          <path d="M48 20 L61 43 H35 Z" fill="#0E0E11" />
          <text
            x="71"
            y="38"
            fill="#0E0E11"
            className="font-display text-[19px] font-bold tracking-[-0.03em]"
          >
            Next.js
          </text>
        </svg>
      );

    case "ga4":
      return (
        <svg viewBox="0 0 160 64" fill="none" className="h-14 w-auto" aria-hidden="true">
          <rect x="44" y="34" width="7" height="12" rx="3.5" fill="#F9AB00" />
          <rect x="55" y="25" width="7" height="21" rx="3.5" fill="#F9AB00" />
          <rect x="66" y="16" width="7" height="30" rx="3.5" fill="#E37400" />
          <text
            x="83"
            y="38"
            fill="#0E0E11"
            className="font-display text-[18px] font-bold tracking-[-0.02em]"
          >
            GA4
          </text>
        </svg>
      );

    case "whatsapp":
    default:
      return (
        <svg viewBox="0 0 160 64" fill="none" className="h-14 w-auto" aria-hidden="true">
          <circle cx="48" cy="32" r="14" fill="#25D366" />
          <path
            d="M42.5 27.5 C43.5 31.5 46.5 34.5 50.5 35.5 L53 33.2 C53.5 32.8 54.2 32.8 54.7 33.2 L56 34.4 C56.5 34.9 56.5 35.8 56 36.3 C54.5 37.8 51.8 38.2 48.2 36.6 C44.2 34.8 41.2 31.8 40.4 27.8 C39.8 25.2 40.4 23.4 41.8 22.5 C42.4 22.1 43.2 22.2 43.6 22.8 L44.6 24.4 C44.9 24.9 44.8 25.6 44.3 26 Z"
            fill="#FFFFFF"
          />
          <text
            x="70"
            y="37"
            fill="#0E0E11"
            className="font-display text-[15px] font-bold tracking-[-0.01em]"
          >
            WhatsApp
          </text>
        </svg>
      );
  }
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

/**
 * Schbang-matched Technology Partners horizontal showcase:
 * centered active badge + copy at opacity-100, dimmed flanking partners at opacity-30,
 * smooth cubic-bezier slide tracking, pause-on-hover auto-advance, and crisp dots.
 */
export function PartnersSection({ partners }: PartnersSectionProps) {
  const [activeIdx, setActiveIdx] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);
  const prefersReducedMotion = React.useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = React.useState(1440);

  const count = partners.length;

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ro = new ResizeObserver((entries) => {
      const nextWidth = entries[0]?.contentRect.width;
      if (nextWidth && nextWidth > 0) {
        setContainerWidth(nextWidth);
      }
    });
    ro.observe(el);

    return () => {
      ro.disconnect();
    };
  }, []);

  // Gentle auto-advance when visible and not hovered/reduced-motion
  React.useEffect(() => {
    if (prefersReducedMotion || isPaused || count <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % count);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [count, isPaused, prefersReducedMotion]);

  // Repeat partners 3x so left/right flanking items remain seamlessly full across wide screens
  const repeatedPartners = React.useMemo(
    () => [...partners, ...partners, ...partners],
    [partners]
  );

  const itemWidth = containerWidth < 640 ? Math.min(280, containerWidth - 48) : 316.8;
  const itemGap = containerWidth < 640 ? 28 : 57.6;
  const virtualIndex = count + activeIdx;
  const trackOffset =
    containerWidth / 2 - (virtualIndex * (itemWidth + itemGap) + itemWidth / 2);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Technology partners"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative z-[1] bg-white py-14 md:py-20"
    >
      <div ref={containerRef} className="relative overflow-hidden">
        <ul
          className="flex"
          style={{
            gap: `${itemGap}px`,
            transform: `translate3d(${trackOffset}px, 0, 0)`,
            transition: prefersReducedMotion
              ? undefined
              : "transform 800ms cubic-bezier(0.65, 0, 0.35, 1)",
          }}
        >
          {repeatedPartners.map((partner, idx) => {
            const isActive = idx === virtualIndex;

            return (
              <li
                key={`${partner.id}-${idx}`}
                aria-hidden={!isActive || undefined}
                style={{ width: `${itemWidth}px` }}
                className={cn(
                  "flex shrink-0 flex-col items-center gap-4 text-center",
                  !prefersReducedMotion && "transition-opacity duration-700",
                  isActive ? "opacity-100" : "opacity-30"
                )}
              >
                <span className="flex h-16 items-center justify-center">
                  <PartnerBadgeSvg id={partner.id} />
                </span>
                <h3 className="font-display text-lg font-bold text-ink xl:text-xl">
                  {partner.name}
                </h3>
                <p className="max-w-xs text-sm leading-relaxed text-ink">
                  {partner.description}
                </p>
              </li>
            );
          })}
        </ul>

        {/* Left/Right half stage controls triggering Schbang's velocity arrow cursor */}
        <button
          type="button"
          onClick={() => setActiveIdx((prev) => (prev - 1 + count) % count)}
          data-cursor-arrow="prev"
          aria-label="Previous partner"
          className="absolute inset-y-0 left-0 z-10 w-1/2 cursor-pointer focus-visible:outline-none"
        />
        <button
          type="button"
          onClick={() => setActiveIdx((prev) => (prev + 1) % count)}
          data-cursor-arrow="next"
          aria-label="Next partner"
          className="absolute inset-y-0 right-0 z-10 w-1/2 cursor-pointer focus-visible:outline-none"
        />
      </div>

      {/* Crisp minimal pill dots matching Schbang's partner pagination */}
      <div data-cursor="native" className="mt-8 flex items-center justify-center gap-2">
        {partners.map((partner, idx) => (
          <button
            key={partner.id}
            type="button"
            onClick={() => setActiveIdx(idx)}
            aria-label={`Go to ${partner.name}`}
            aria-current={idx === activeIdx ? "true" : undefined}
            className={cn(
              "h-1.5 rounded-full cursor-pointer",
              idx === activeIdx ? "w-6 bg-ink" : "w-1.5 bg-[#D4D8DD]"
            )}
          />
        ))}
      </div>
    </section>
  );
}
