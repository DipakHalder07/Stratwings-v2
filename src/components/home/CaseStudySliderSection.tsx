"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";
import type { ClientCaseStudy } from "@/types/client";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { getGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface CaseStudySliderSectionProps {
  clients: ClientCaseStudy[];
}

export function CaseStudySliderSection({ clients }: CaseStudySliderSectionProps) {
  const sectionRef = React.useRef<HTMLElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const progressBarRef = React.useRef<HTMLDivElement>(null);
  const scrollTriggerRef = React.useRef<ScrollTriggerType | null>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);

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
            scrub: 0.85,
            start: "top top",
            end: () => `+=${getScrollDistance()}`,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              const idx = Math.round(self.progress * (clients.length - 1));
              setActiveIndex(idx);
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${Math.max(0.06, self.progress)})`;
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
  }, [clients.length]);

  const navigateToSlide = (targetIndex: number) => {
    const clamped = Math.max(0, Math.min(clients.length - 1, targetIndex));
    const st = scrollTriggerRef.current;

    if (st && clients.length > 1) {
      const progress = clamped / (clients.length - 1);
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
    if (!track || clients.length === 0) return;
    const scrollCenter = track.scrollLeft + track.clientWidth * 0.35;
    let closest = 0;
    let minDiff = Number.POSITIVE_INFINITY;

    Array.from(track.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const diff = Math.abs(el.offsetLeft - track.offsetLeft - scrollCenter + el.clientWidth * 0.25);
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
      className="overflow-hidden border-b border-line bg-canvas py-16 md:py-20 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-12"
    >
      <div className="container-editorial">
        <SectionHeading
          eyebrow="Selected Case Studies"
          title="Work measured in footfall, bookings & reach."
          description="Scroll through featured partnerships (flagged sample benchmarks pending final client sign-off)."
          action={
            <div className="flex items-center gap-3">
              <span className="font-display text-sm font-bold tabular-nums text-ink-secondary">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(clients.length).padStart(2, "0")}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigateToSlide(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous case study"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-ink hover:bg-ink hover:text-on-dark disabled:opacity-35 cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateToSlide(activeIndex + 1)}
                  disabled={activeIndex === clients.length - 1}
                  aria-label="Next case study"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-ink hover:bg-ink hover:text-on-dark disabled:opacity-35 cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          }
          className="mb-8"
        />
      </div>

      {/* Horizontal Track — GSAP ScrollTrigger translates X on desktop; swipe snap on mobile/tablet */}
      <div
        ref={trackRef}
        onScroll={handleMobileScroll}
        data-cursor="drag"
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-3 will-change-transform [scrollbar-width:none] sm:px-8 lg:overflow-visible lg:px-12 [&::-webkit-scrollbar]:hidden"
      >
        {clients.map((client, idx) => (
          <article
            key={client.slug}
            className="group relative w-[88vw] shrink-0 snap-start overflow-hidden rounded-[1.75rem] border border-line bg-dark text-on-dark sm:w-[82vw] lg:w-[74vw] xl:w-[1000px]"
          >
            <div className="grid min-h-[430px] lg:grid-cols-12">
              <div className="relative min-h-[240px] overflow-hidden sm:min-h-[300px] lg:col-span-7 lg:min-h-[460px]">
                <Image
                  src={client.coverImage.src}
                  alt={client.coverImage.alt}
                  width={client.coverImage.width}
                  height={client.coverImage.height}
                  loading="eager"
                  sizes="(max-width: 768px) 90vw, 680px"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark/70 via-transparent to-dark/25 lg:bg-gradient-to-r lg:from-transparent lg:to-dark/45"
                />

                <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
                  <Badge variant="dark" className="bg-dark/80 backdrop-blur-md">
                    {client.industryLabel}
                  </Badge>
                  {client.isSampleData ? (
                    <Badge variant="sample" size="sm">
                      Sample Metrics
                    </Badge>
                  ) : null}
                </div>

                <span className="absolute bottom-4 left-4 font-display text-xs font-bold tracking-[0.2em] uppercase text-on-dark/80 tabular-nums">
                  Case {String(idx + 1).padStart(2, "0")} · {client.location}
                </span>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-9">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="type-eyebrow text-accent">{client.name}</span>
                    <span className="font-display text-[11px] uppercase tracking-[0.14em] text-on-dark-muted">
                      {client.logoSubtext}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-display text-2xl font-bold leading-[1.15] tracking-tight text-on-dark sm:text-[1.75rem]">
                    {client.headlineResult}
                  </h3>

                  <p className="mt-3.5 text-sm leading-relaxed text-on-dark-muted">
                    {client.brief}
                  </p>
                </div>

                <div className="mt-6 border-t border-line-dark pt-5">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="font-display text-3xl font-extrabold text-accent sm:text-4xl">
                        {client.keyStat.value}
                      </p>
                      <p className="mt-1 text-xs text-on-dark-muted">
                        {client.keyStat.label}
                      </p>
                    </div>

                    <Link
                      href={`/work/${client.slug}`}
                      data-cursor="view"
                      aria-label={`Read ${client.name} case study`}
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-on-dark text-ink transition-all duration-200 hover:scale-105 hover:bg-accent"
                    >
                      <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Scrubbed GSAP Progress Track + Dots + Full Portfolio Link */}
      <div className="container-editorial mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="hidden h-1 w-40 overflow-hidden rounded-full bg-ink/12 lg:block">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-accent transition-transform duration-75"
              style={{ transform: "scaleX(0.08)" }}
            />
          </div>
          <div className="flex items-center gap-2" aria-label="Case study slide indicators">
            {clients.map((client, idx) => (
              <button
                key={client.slug}
                type="button"
                onClick={() => navigateToSlide(idx)}
                aria-label={`Go to ${client.name} case study`}
                className={cn(
                  "h-2 rounded-full transition-all duration-300 cursor-pointer",
                  idx === activeIndex ? "w-7 bg-ink" : "w-2 bg-ink/20 hover:bg-ink/40"
                )}
              />
            ))}
          </div>
        </div>

        <Link
          href="/work"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent-ink"
        >
          <span>View Full Portfolio</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
