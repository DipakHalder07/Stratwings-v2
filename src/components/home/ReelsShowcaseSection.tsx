"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { FeaturedReelItem } from "@/lib/cms/clients";
import { PhoneMockup } from "@/components/shared/PhoneMockup";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { getGsap } from "@/lib/gsap";

interface ReelsShowcaseSectionProps {
  reels: FeaturedReelItem[];
}

export function ReelsShowcaseSection({ reels }: ReelsShowcaseSectionProps) {
  const railRef = React.useRef<HTMLDivElement>(null);

  const scrollTweenRef = React.useRef<gsap.core.Tween | null>(null);
  const scrollTargetRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const { gsap } = getGsap();
    const cards = Array.from(rail.querySelectorAll<HTMLElement>("[data-reel-card]"));
    const phones = Array.from(rail.querySelectorAll<HTMLElement>("[data-reel-phone]"));
    const mm = gsap.matchMedia();

    // Phones glide in one after another when the rail scrolls into view
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(phones, {
        x: 160,
        autoAlpha: 0,
        duration: 1.1,
        ease: "power3.out",
        stagger: 0.1,
        clearProps: "transform,opacity,visibility",
        scrollTrigger: { trigger: rail, start: "top 80%", once: true },
      });
    });

    // Mobile: each phone grows as it nears the centre and shrinks as it leaves, following the swipe
    mm.add(
      { isMobile: "(max-width: 639px)", reduceMotion: "(prefers-reduced-motion: reduce)" },
      (context) => {
        if (!context.conditions?.isMobile) return;
        const duration = context.conditions.reduceMotion ? 0 : 0.35;

        const updateScale = (tweenDuration: number) => {
          const railCentre = rail.scrollLeft + rail.clientWidth / 2;
          cards.forEach((card) => {
            const cardCentre = card.offsetLeft + card.offsetWidth / 2;
            const distance = Math.min(Math.abs(cardCentre - railCentre) / card.offsetWidth, 1);
            gsap.to(card, {
              scale: 1 - distance * 0.1,
              duration: tweenDuration,
              ease: "power2.out",
              overwrite: "auto",
            });
          });
        };
        const onScroll = () => updateScale(duration);

        updateScale(0);
        rail.addEventListener("scroll", onScroll, { passive: true });
        return () => {
          rail.removeEventListener("scroll", onScroll);
          gsap.killTweensOf(cards);
          gsap.set(cards, { clearProps: "transform" });
        };
      }
    );

    // A swipe or wheel always wins over a running arrow glide
    const stopGlide = () => {
      scrollTweenRef.current?.kill();
      scrollTweenRef.current = null;
      scrollTargetRef.current = null;
      rail.style.scrollSnapType = "";
    };
    rail.addEventListener("pointerdown", stopGlide);
    rail.addEventListener("wheel", stopGlide, { passive: true });

    return () => {
      rail.removeEventListener("pointerdown", stopGlide);
      rail.removeEventListener("wheel", stopGlide);
      stopGlide();
      mm.revert();
    };
  }, [reels]);

  const nudgeRail = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    const [first, second] = rail.querySelectorAll<HTMLElement>("[data-reel-card]");
    if (!first || !second) return;

    // Quick repeat taps continue from where the running glide is heading
    const step = second.offsetLeft - first.offsetLeft;
    const from = scrollTargetRef.current ?? rail.scrollLeft;
    const target = Math.min(
      Math.max((Math.round(from / step) + direction) * step, 0),
      rail.scrollWidth - rail.clientWidth
    );

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      rail.scrollLeft = target;
      return;
    }

    const { gsap } = getGsap();
    scrollTweenRef.current?.kill();
    scrollTargetRef.current = target;
    rail.style.scrollSnapType = "none";
    scrollTweenRef.current = gsap.to(rail, {
      scrollLeft: target,
      duration: 0.8,
      ease: "power3.out",
      onComplete: () => {
        rail.style.scrollSnapType = "";
        scrollTweenRef.current = null;
        scrollTargetRef.current = null;
      },
    });
  };

  return (
    <section className="relative overflow-x-clip bg-white py-18 text-ink scroll-mt-20 md:py-24">
      <div className="container-editorial relative z-10">
        <SectionHeading
          title="You get three seconds. We make them count."
          description="Reels shot and cut by our own crew in Siliguri and Kolkata. Tap a phone, we dare you to watch just one."
          tone="light"
          action={
            <div className="flex w-full items-center justify-between gap-5 md:w-auto md:justify-end">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 border-b border-black/45 pb-1 font-display text-sm font-medium text-ink hover:border-black"
              >
                <span>All Reels &amp; Shoots</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              <div className="hidden items-center gap-2.5 md:flex">
                <button
                  type="button"
                  onClick={() => nudgeRail(-1)}
                  aria-label="Scroll reels left"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-black/15 bg-white text-ink shadow-sm hover:border-black/40 hover:bg-[#F4F4F6] dark:border-white/15 dark:bg-[#111624] dark:hover:border-white/35 dark:hover:bg-[#182035]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => nudgeRail(1)}
                  aria-label="Scroll reels right"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-black/15 bg-white text-ink shadow-sm hover:border-black/40 hover:bg-[#F4F4F6] dark:border-white/15 dark:bg-[#111624] dark:hover:border-white/35 dark:hover:bg-[#182035]"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          }
          className="mb-5 md:mb-10"
        />
      </div>

      {/* Container-aligned horizontal iPhone rail (centered swipe rail on mobile) */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] sm:px-9 lg:px-[4.5rem]">
        <div
          ref={railRef}
          className="relative flex snap-x snap-proximity overflow-x-auto overscroll-x-contain px-[calc(50%-min(162px,42vw))] py-2 pb-4 [scrollbar-width:none] sm:-mx-[3px] sm:gap-5 sm:px-[3px] md:snap-none [&::-webkit-scrollbar]:hidden"
        >
          {reels.map((item) => (
            <div
              key={item.video.id}
              data-reel-card
              className="flex w-[min(324px,84vw)] shrink-0 snap-center flex-col items-center sm:w-[calc((100%-20px)/2)] sm:snap-start md:w-[calc((100%-40px)/3)] lg:w-[calc((100%-60px)/4)] xl:w-[calc((100%-80px)/5)]"
            >
              <div data-reel-phone className="w-full">
                <PhoneMockup video={item.video} className="max-w-none" />
              </div>
            </div>
          ))}
        </div>

        {/* Mobile-only centered slider arrows below the phone rail */}
        <div className="mt-2 flex items-center justify-center gap-3 md:hidden">
          <button
            type="button"
            onClick={() => nudgeRail(-1)}
            aria-label="Scroll reels left"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-black/15 bg-white text-ink shadow-sm dark:border-white/15 dark:bg-[#111624]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => nudgeRail(1)}
            aria-label="Scroll reels right"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-black/15 bg-white text-ink shadow-sm dark:border-white/15 dark:bg-[#111624]"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
