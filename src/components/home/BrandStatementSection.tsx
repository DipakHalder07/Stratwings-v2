"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { getGsap } from "@/lib/gsap";

export function BrandStatementSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const waveRef = React.useRef<SVGSVGElement>(null);
  const arrowRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        if (waveRef.current) {
          gsap.fromTo(
            waveRef.current,
            { xPercent: -4 },
            {
              xPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            }
          );
        }

        if (arrowRef.current) {
          gsap.fromTo(
            arrowRef.current,
            { x: -24 },
            {
              x: 34,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 80%",
                end: "bottom 30%",
                scrub: 0.8,
              },
            }
          );
        }

        gsap.from("[data-brand-reveal]", {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-line bg-surface py-18 md:py-24 lg:py-28"
    >
      {/* GSAP ScrollTrigger scrubbed geometric line-art watermark */}
      <svg
        ref={waveRef}
        aria-hidden="true"
        viewBox="0 0 1440 280"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-12 top-1/2 h-56 w-[calc(100%+6rem)] -translate-y-1/2 opacity-60 will-change-transform"
      >
        <line x1="0" y1="140" x2="1440" y2="140" stroke="#DFDBD0" strokeWidth="1" />
        <circle cx="180" cy="140" r="110" stroke="#DFDBD0" strokeWidth="1" />
        <circle cx="460" cy="140" r="110" stroke="#DFDBD0" strokeWidth="1" />
        <path
          d="M570 140C570 79 619 30 680 30C735 30 765 72 820 72C875 72 905 30 960 30C1021 30 1070 79 1070 140C1070 201 1021 250 960 250C905 250 875 208 820 208C765 208 735 250 680 250C619 250 570 201 570 140Z"
          stroke="#DFDBD0"
          strokeWidth="1"
        />
        <circle cx="1220" cy="140" r="110" stroke="#DFDBD0" strokeWidth="1" />
      </svg>

      <div className="container-editorial relative z-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left column: bold title + GSAP scroll-gliding architectural arrow */}
          <div data-brand-reveal className="lg:col-span-5">
            <p className="type-eyebrow text-accent-ink">The Stratwings Ethos</p>
            <h2 className="type-display-1 mt-3 text-ink">What defines us</h2>

            <div
              ref={arrowRef}
              aria-hidden="true"
              className="mt-7 hidden items-center gap-4 will-change-transform lg:flex"
            >
              <span className="h-[2.5px] w-28 bg-ink" />
              <ArrowRight className="h-11 w-11 -ml-5 stroke-[2] text-ink" />
            </div>
          </div>

          {/* Right column: crisp agency manifesto & About CTA */}
          <div data-brand-reveal className="lg:col-span-7">
            <p className="font-display text-xl font-semibold leading-[1.32] tracking-tight text-ink sm:text-2xl lg:text-[1.8rem]">
              We don&apos;t chase vanity impressions. We pair cinema-grade storytelling with
              sharp performance marketing so hospitality, bridal, nightlife, and ambitious
              consumer brands turn scrolls into real revenue.
            </p>

            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-secondary">
              Born from a tight-knit creative collective in Siliguri and scaling out of
              Bangalore, Stratwings runs lean, senior-led squads—uniting Reels directors,
              brand designers, Next.js engineers, and media buyers under one roof.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Button asChild variant="primary" size="lg">
                <Link href="/about">
                  <span>Dive Into Our Story</span>
                  <ElongatedArrow />
                </Link>
              </Button>
              <Link
                href="/culture"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-ink underline-offset-4 transition-colors hover:text-accent-ink hover:underline"
              >
                <span>Explore Stratwings Culture</span>
                <ElongatedArrow />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
