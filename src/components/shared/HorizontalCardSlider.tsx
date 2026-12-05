"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";
import type { MediaAsset } from "@/types/common";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { getGsap } from "@/lib/gsap";

export interface SliderCardItem {
  id: string;
  image: MediaAsset;
  heading: string;
  description: string;
  highlights?: string[];
  metricValue: string;
  metricLabel: string;
  href: string;
  ctaAriaLabel: string;
}

interface HorizontalCardSliderProps {
  title: string;
  description: string;
  items: SliderCardItem[];
  footerLinkLabel: string;
  footerLinkHref: string;
  prevAriaLabel: string;
  nextAriaLabel: string;
}

/**
 * Minimal architectural horizontal showcase: desktop GSAP ScrollTrigger pinned
 * scroll with hairline progress indicator, mobile/tablet native touch snap.
 */
export function HorizontalCardSlider({
  title,
  description,
  items,
  footerLinkLabel,
  footerLinkHref,
  prevAriaLabel,
  nextAriaLabel,
}: HorizontalCardSliderProps) {
  const sectionRef = React.useRef<HTMLElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const progressBarRef = React.useRef<HTMLDivElement>(null);
  const scrollTriggerRef = React.useRef<ScrollTriggerType | null>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);

  const initialScale = items.length > 0 ? 1 / items.length : 1;

  // Desktop (>=1024px) GSAP ScrollTrigger pinned horizontal scroll; mobile/tablet stays native touch snap
  React.useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const ctx = gsap.context(() => {
        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth + 48);

        const tween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 0.25,
            start: "top top",
            end: () => `+=${getScrollDistance()}`,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              const idx = Math.round(self.progress * Math.max(0, items.length - 1));
              setActiveIndex(idx);
              if (progressBarRef.current) {
                const floor = items.length > 0 ? 1 / items.length : 0.1;
                const scale = floor + self.progress * (1 - floor);
                progressBarRef.current.style.transform = `scaleX(${Math.min(1, scale)})`;
              }
            },
          },
        });

        scrollTriggerRef.current = tween.scrollTrigger ?? null;
      }, sectionRef);

      return () => {
        scrollTriggerRef.current = null;
        ctx.revert();
      };
    });

    return () => mm.revert();
  }, [items.length]);

  const navigateToSlide = (targetIndex: number) => {
    const clamped = Math.max(0, Math.min(items.length - 1, targetIndex));
    const st = scrollTriggerRef.current;

    if (st && items.length > 1) {
      const progress = clamped / (items.length - 1);
      const targetY = st.start + (st.end - st.start) * progress;
      window.scrollTo({ top: targetY, behavior: "smooth" });
      setActiveIndex(clamped);
      return;
    }

    const track = trackRef.current;
    if (!track) return;
    const card = track.children[clamped] as HTMLElement | undefined;
    if (card) {
      track.scrollTo({
        left: card.offsetLeft - track.offsetLeft,
        behavior: "smooth",
      });
      setActiveIndex(clamped);
    }
  };

  const handleMobileScroll = () => {
    if (scrollTriggerRef.current) return;
    const track = trackRef.current;
    if (!track || items.length === 0) return;

    const maxScroll = Math.max(1, track.scrollWidth - track.clientWidth);
    const ratio = Math.min(1, Math.max(0, track.scrollLeft / maxScroll));
    if (progressBarRef.current) {
      const floor = 1 / items.length;
      progressBarRef.current.style.transform = `scaleX(${floor + ratio * (1 - floor)})`;
    }

    const scrollCenter = track.scrollLeft + track.clientWidth * 0.35;
    let closest = 0;
    let minDiff = Number.POSITIVE_INFINITY;

    Array.from(track.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const diff = Math.abs(
        el.offsetLeft - track.offsetLeft - scrollCenter + el.clientWidth * 0.25
      );
      if (diff < minDiff) {
        minDiff = diff;
        closest = idx;
      }
    });
    setActiveIndex(closest);
  };

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-white py-16 md:py-24 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-16"
    >
      <div className="container-editorial">
        <SectionHeading
          title={title}
          description={description}
          action={
            <div className="flex items-center gap-3.5">
              <span className="font-display text-xs font-semibold tracking-wider tabular-nums text-ink-muted">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigateToSlide(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label={prevAriaLabel}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0E0E11]/15 bg-white text-ink hover:border-ink disabled:opacity-30 cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateToSlide(activeIndex + 1)}
                  disabled={activeIndex === items.length - 1}
                  aria-label={nextAriaLabel}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0E0E11]/15 bg-white text-ink hover:border-ink disabled:opacity-30 cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          }
          className="mb-8"
        />
      </div>

      {/* Horizontal Editorial Card Rail */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-20 bg-gradient-to-l from-white via-white/80 to-transparent sm:block lg:w-[max(8rem,calc((100vw-1440px)/2+8rem))]"
        />

        <div
          ref={trackRef}
          onScroll={handleMobileScroll}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 will-change-transform [scrollbar-width:none] sm:px-9 lg:overflow-visible lg:px-[max(4.5rem,calc((100vw-1440px)/2+4.5rem))] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item) => (
            <article
              key={item.id}
              className="w-[88vw] shrink-0 snap-start overflow-hidden rounded-2xl border border-[#0E0E11]/10 bg-[#FAF9F6] text-ink sm:w-[82vw] lg:w-[74vw] xl:w-[1000px]"
            >
              <div className="grid lg:min-h-[450px] lg:grid-cols-12">
                <div className="relative aspect-[16/10] overflow-hidden bg-subtle sm:aspect-[16/9] lg:col-span-7 lg:aspect-auto lg:h-full">
                  <SkeletonImage
                    src={item.image.src}
                    alt={item.image.alt}
                    width={item.image.width}
                    height={item.image.height}
                    loading="eager"
                    skeletonTone="light"
                    skeletonSize="lg"
                    sizes="(max-width: 768px) 90vw, 680px"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
                  <div>
                    <h3 className="font-display text-2xl font-bold leading-[1.15] tracking-[-0.02em] text-ink sm:text-[1.75rem]">
                      {item.heading}
                    </h3>

                    <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>

                    {item.highlights && item.highlights.length > 0 ? (
                      <ul className="mt-6 space-y-2.5 border-t border-[#0E0E11]/10 pt-5">
                        {item.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2.5 text-[13px] leading-snug text-ink-secondary"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-ink/40"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>

                  <div className="mt-7 flex items-center justify-between gap-4 border-t border-[#0E0E11]/10 pt-5">
                    <div className="min-w-0 truncate">
                      <span className="font-display text-sm font-semibold tabular-nums text-accent-ink">
                        {item.metricValue}
                      </span>
                      <span className="ml-2.5 text-xs text-ink-muted">
                        {item.metricLabel}
                      </span>
                    </div>

                    <Link
                      href={item.href}
                      aria-label={item.ctaAriaLabel}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#0E0E11]/15 bg-white text-ink hover:border-ink hover:bg-ink hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Minimal Hairline Progress Track + Index Link */}
      <div className="container-editorial mt-6 flex items-center justify-between gap-4">
        <div className="h-[2px] w-32 overflow-hidden bg-[#0E0E11]/10 sm:w-44">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-ink"
            style={{ transform: `scaleX(${initialScale})` }}
          />
        </div>

        <Link
          href={footerLinkHref}
          className="inline-flex items-center gap-2.5 font-display text-sm font-semibold text-ink hover:text-accent-ink"
        >
          <span>{footerLinkLabel}</span>
          <ElongatedArrow />
        </Link>
      </div>
    </section>
  );
}
