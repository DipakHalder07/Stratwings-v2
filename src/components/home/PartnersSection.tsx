"use client";

import * as React from "react";
import type { PartnerSpotlightItem } from "@data/home";
import { PlatformLogo } from "@/components/home/PlatformLogo";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

interface PartnersSectionProps {
  partners: PartnerSpotlightItem[];
}

/**
 * Horizontal showcase of the platforms Stratwings works with:
 * centered active badge + copy at opacity-100, dimmed flanking partners at opacity-30,
 * smooth cubic-bezier slide tracking, pause-on-hover auto-advance, and crisp dots.
 */
export function PartnersSection({ partners }: PartnersSectionProps) {
  const [activeIdx, setActiveIdx] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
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
      aria-label="Platforms we work with"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative z-[1] bg-white py-14 md:py-20"
    >
      <div ref={containerRef} data-gsap-reveal className="relative overflow-hidden">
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
            const isClone = idx < count || idx >= count * 2;
            const isActive = idx === virtualIndex;

            return (
              <li
                key={`${partner.id}-${idx}`}
                aria-hidden={isClone || !isActive || undefined}
                style={{ width: `${itemWidth}px` }}
                className={cn(
                  "flex shrink-0 flex-col items-center gap-4 text-center",
                  !prefersReducedMotion && "transition-opacity duration-700",
                  isActive ? "opacity-100" : "opacity-30"
                )}
              >
                <span className="flex h-16 items-center justify-center">
                  <PlatformLogo id={partner.id} />
                </span>
                {isClone ? (
                  <p className="font-display text-lg font-medium tracking-[-0.02em] text-ink xl:text-xl">
                    {partner.name}
                  </p>
                ) : (
                  <h3 className="font-display text-lg font-medium tracking-[-0.02em] text-ink xl:text-xl">
                    {partner.name}
                  </h3>
                )}
                <p className="max-w-xs text-sm leading-relaxed text-ink">
                  {partner.description}
                </p>
              </li>
            );
          })}
        </ul>

        {/* Left/Right half stage controls triggering velocity arrow cursor */}
        <button
          type="button"
          onClick={() => setActiveIdx((prev) => (prev - 1 + count) % count)}
          data-cursor-arrow="prev"
          aria-label="Previous platform"
          className="absolute inset-y-0 left-0 z-10 w-1/2 cursor-pointer focus-visible:outline-none"
        />
        <button
          type="button"
          onClick={() => setActiveIdx((prev) => (prev + 1) % count)}
          data-cursor-arrow="next"
          aria-label="Next platform"
          className="absolute inset-y-0 right-0 z-10 w-1/2 cursor-pointer focus-visible:outline-none"
        />
      </div>

      {/* Crisp minimal pill pagination dots */}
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
              idx === activeIdx ? "w-6 bg-ink" : "w-1.5 bg-[#D4D8DD] dark:bg-white/25"
            )}
          />
        ))}
      </div>
    </section>
  );
}
