"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";
import type { ClientCaseStudy } from "@/types/client";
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
          title="Work measured in footfall, bookings & reach."
          description="Scroll through featured partnerships across hospitality, nightlife, bridal, and tech."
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
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0E0E11]/15 bg-white/85 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_10px_-2px_rgba(14,14,17,0.08)] backdrop-blur-sm hover:border-[#0E0E11]/35 hover:bg-white disabled:opacity-35 cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateToSlide(activeIndex + 1)}
                  disabled={activeIndex === clients.length - 1}
                  aria-label="Next case study"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0E0E11]/15 bg-white/85 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_10px_-2px_rgba(14,14,17,0.08)] backdrop-blur-sm hover:border-[#0E0E11]/35 hover:bg-white disabled:opacity-35 cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          }
          className="mb-8"
        />
      </div>

      {/* Horizontal Track with subtle outer-container frosted light feather */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-24 bg-gradient-to-l from-canvas via-canvas/75 to-transparent backdrop-blur-[8px] [mask-image:linear-gradient(to_left,black_40%,transparent_100%)] sm:block lg:w-[max(9rem,calc((100vw-1440px)/2+9rem))]"
        />

        <div
          ref={trackRef}
          onScroll={handleMobileScroll}
          data-cursor="drag"
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 will-change-transform [scrollbar-width:none] sm:px-9 lg:overflow-visible lg:px-[max(4.5rem,calc((100vw-1440px)/2+4.5rem))] [&::-webkit-scrollbar]:hidden"
        >
          {clients.map((client) => (
            <article
              key={client.slug}
              className="group relative w-[88vw] shrink-0 snap-start overflow-hidden rounded-[2rem] border border-white/10 bg-[#0E0E11] text-on-dark shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_32px_72px_-32px_rgba(14,14,17,0.48)] sm:w-[82vw] lg:w-[74vw] xl:w-[1000px]"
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
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="relative flex flex-col justify-between bg-[radial-gradient(circle_at_90%_12%,rgba(255,77,28,0.12),transparent_55%)] p-6 sm:p-8 lg:col-span-5 lg:p-9">
                  <div>
                    <h3 className="font-display text-2xl font-bold leading-[1.15] tracking-tight text-white sm:text-[1.75rem]">
                      {client.headlineResult}
                    </h3>

                    <p className="mt-3.5 text-sm leading-relaxed text-on-dark-muted">
                      {client.brief}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="bg-gradient-to-br from-[#FF6E45] to-[#FF4D1C] bg-clip-text font-display text-3xl font-extrabold text-transparent sm:text-4xl">
                          {client.keyStat.value}
                        </p>
                        <p className="mt-1 text-xs text-on-dark-muted">
                          {client.name} · {client.keyStat.label}
                        </p>
                      </div>

                      <Link
                        href={`/work/${client.slug}`}
                        data-cursor="view"
                        aria-label={`Read ${client.name} case study`}
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white text-ink shadow-[inset_0_1px_0_rgba(255,255,255,1),0_10px_24px_-8px_rgba(0,0,0,0.65)] hover:bg-accent hover:border-accent"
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
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-accent-ink"
        >
          <span>View Full Portfolio</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
