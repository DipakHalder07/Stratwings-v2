"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award, Flame, Heart, Trophy } from "lucide-react";
import type { MonthlyUpdate } from "@/types/monthly";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getGsap } from "@/lib/gsap";

interface MonthlySpotlightSectionProps {
  monthly: MonthlyUpdate;
}

export function MonthlySpotlightSection({ monthly }: MonthlySpotlightSectionProps) {
  const sectionRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-monthly-card]", {
          y: 34,
          opacity: 0,
          duration: 0.72,
          stagger: 0.085,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-monthly-grid]",
            start: "top 86%",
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
      id="this-month"
      className="border-b border-line bg-canvas py-18 md:py-24"
    >
      <div className="container-editorial">
        {/* Top feature split echoing "Month In A Nutshell" editorial banner */}
        <div className="grid gap-8 border-b border-line pb-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accentSoft">This Month at Stratwings</Badge>
              {monthly.isSampleData ? (
                <Badge variant="sample" size="sm">
                  Sample Edition Data
                </Badge>
              ) : null}
            </div>

            <h2 className="type-display-1 mt-4 text-ink">
              Month In A Nutshell
              <span className="block text-ink/50">{monthly.displayMonth} Edition</span>
            </h2>

            <p className="type-lead mt-4 max-w-xl text-ink-secondary">
              {monthly.announcementText}. Powered directly from{" "}
              <code className="rounded bg-subtle px-1.5 py-0.5 font-mono text-xs text-ink">
                /data/monthly/{monthly.month}.json
              </code>
              .
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button asChild variant="primary" size="md">
                <Link href={`/journal/${monthly.journalSlug}`}>
                  <span>Read the edition</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="md">
                <Link href="/culture">View Past Months</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <Link
              href={`/journal/${monthly.journalSlug}`}
              data-cursor="open"
              className="group relative block overflow-hidden rounded-[1.75rem] border border-ink/10 bg-accent p-7 text-ink shadow-[0_24px_60px_-24px_rgba(255,77,28,0.45)] transition-transform duration-300 hover:-translate-y-1 sm:p-9"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-15"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 1px 1px, #0E0E11 1px, transparent 0)",
                  backgroundSize: "18px 18px",
                }}
              />

              <div className="relative z-10 flex min-h-[195px] flex-col justify-between sm:min-h-[230px]">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-dark px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-on-dark">
                    <Flame className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    {monthly.displayMonth}
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-dark text-on-dark transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                <div className="my-5">
                  <p className="font-display text-3xl font-extrabold uppercase leading-[0.94] tracking-[-0.04em] text-ink sm:text-4xl">
                    OUR MONTH
                    <br />
                    IN A NUTSHELL
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-ink/20 pt-3.5 text-xs font-bold uppercase tracking-[0.12em]">
                  <span>Siliguri &amp; Bangalore Dispatch</span>
                  <span>4 Highlights Inside →</span>
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* 4 Monthly Spotlight Cards with GSAP staggered reveal */}
        <div data-monthly-grid className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <article
            data-monthly-card
            className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-subtle">
              <Image
                src={monthly.employeeOfTheMonth.photo.src}
                alt={monthly.employeeOfTheMonth.photo.alt}
                width={monthly.employeeOfTheMonth.photo.width}
                height={monthly.employeeOfTheMonth.photo.height}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="h-full w-full object-cover"
              />
              <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-dark/85 px-2.5 py-1 text-[11px] font-semibold text-on-dark backdrop-blur-sm">
                <Trophy className="h-3 w-3 text-accent" aria-hidden="true" />
                Employee of the Month
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <span className="text-xs font-semibold text-accent-ink">
                {monthly.employeeOfTheMonth.office} Studio
              </span>
              <h3 className="mt-1 font-display text-base font-bold text-ink">
                {monthly.employeeOfTheMonth.name}
              </h3>
              <p className="text-xs font-medium text-ink-muted">
                {monthly.employeeOfTheMonth.role}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-ink-secondary">
                {monthly.employeeOfTheMonth.citation}
              </p>
            </div>
          </article>

          <article
            data-monthly-card
            className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-subtle">
              <Image
                src={monthly.bestPostOfTheMonth.image.src}
                alt={monthly.bestPostOfTheMonth.image.alt}
                width={monthly.bestPostOfTheMonth.image.width}
                height={monthly.bestPostOfTheMonth.image.height}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="h-full w-full object-cover"
              />
              <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-dark/85 px-2.5 py-1 text-[11px] font-semibold text-on-dark backdrop-blur-sm">
                <Heart className="h-3 w-3 text-accent" aria-hidden="true" />
                Best Post
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <span className="text-xs font-semibold text-accent-ink">
                  {monthly.bestPostOfTheMonth.clientName}
                </span>
                <h3 className="mt-1 font-display text-base font-bold text-ink">
                  {monthly.bestPostOfTheMonth.title}
                </h3>
                <p className="mt-2 text-xs font-semibold text-ink-secondary">
                  {monthly.bestPostOfTheMonth.metric}
                </p>
              </div>
              <a
                href={monthly.bestPostOfTheMonth.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-ink hover:text-accent-ink"
              >
                <span>View on Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>

          <article
            data-monthly-card
            className="flex flex-col overflow-hidden rounded-2xl border border-line bg-dark text-on-dark"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-dark-elevated">
              <Image
                src={monthly.topReelOfTheMonth.video.poster.src}
                alt={monthly.topReelOfTheMonth.video.poster.alt}
                width={monthly.topReelOfTheMonth.video.poster.width}
                height={monthly.topReelOfTheMonth.video.poster.height}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="h-full w-full object-cover"
              />
              <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold text-ink">
                <Flame className="h-3 w-3" aria-hidden="true" />
                Top Reel
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <span className="text-xs font-semibold text-accent">
                  {monthly.topReelOfTheMonth.clientName}
                </span>
                <h3 className="mt-1 font-display text-base font-bold text-on-dark">
                  {monthly.topReelOfTheMonth.video.title}
                </h3>
                <p className="mt-2 text-xs font-semibold text-on-dark-muted">
                  {monthly.topReelOfTheMonth.views}
                </p>
              </div>
              <Link
                href={`/work/${monthly.topReelOfTheMonth.clientSlug}`}
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
              >
                <span>Watch in case study</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>

          <article
            data-monthly-card
            className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-subtle">
              <Image
                src={monthly.clientOfTheMonth.cover.src}
                alt={monthly.clientOfTheMonth.cover.alt}
                width={monthly.clientOfTheMonth.cover.width}
                height={monthly.clientOfTheMonth.cover.height}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="h-full w-full object-cover"
              />
              <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-dark/85 px-2.5 py-1 text-[11px] font-semibold text-on-dark backdrop-blur-sm">
                <Award className="h-3 w-3 text-accent" aria-hidden="true" />
                Client of the Month
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <span className="text-xs font-semibold text-accent-ink">
                  Spotlight Partner
                </span>
                <h3 className="mt-1 font-display text-base font-bold text-ink">
                  {monthly.clientOfTheMonth.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  {monthly.clientOfTheMonth.highlight}
                </p>
              </div>
              <Link
                href={`/work/${monthly.clientOfTheMonth.slug}`}
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-ink hover:text-accent-ink"
              >
                <span>See campaign results</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
