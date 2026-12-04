"use client";

import * as React from "react";
import type { ClientCaseStudy } from "@/types/client";
import { Badge } from "@/components/ui/badge";
import { Counter } from "@/components/shared/Counter";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { getGsap } from "@/lib/gsap";

interface ClientResultsSectionProps {
  client: ClientCaseStudy;
}

export function ClientResultsSection({ client }: ClientResultsSectionProps) {
  const chartRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-result-bar]", {
          scaleX: 0.12,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: chartRef.current,
            start: "top 88%",
            once: true,
          },
        });
      }, chartRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="border-b border-line bg-dark py-18 text-on-dark md:py-24">
      <div className="container-editorial">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SectionHeading
            eyebrow="Measured Impact"
            title={`Results delivered for ${client.name}`}
            description="Performance lift tracked across reach, engagement quality, and direct conversion pipeline."
            tone="dark"
          />
          {client.isSampleData ? (
            <Badge variant="sample">Sample Data — Pending Client Verification</Badge>
          ) : null}
        </div>

        {/* Animated Counter KPI Strip */}
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {client.results.counters.map((counter) => (
            <div
              key={counter.label}
              className="rounded-2xl border border-line-dark bg-dark-elevated p-6"
            >
              <p className="font-display text-3xl font-extrabold text-accent sm:text-4xl">
                <Counter
                  value={counter.value}
                  prefix={counter.prefix}
                  suffix={counter.suffix}
                  decimals={counter.decimals ?? 0}
                />
              </p>
              <p className="mt-2 text-xs leading-snug text-on-dark-muted sm:text-sm">
                {counter.label}
              </p>
            </div>
          ))}
        </div>

        {/* Before vs After Visual Comparison Chart */}
        {client.results.beforeAfter.length > 0 ? (
          <div
            ref={chartRef}
            className="mt-10 rounded-3xl border border-line-dark bg-dark-elevated p-6 sm:p-8"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="type-eyebrow text-accent">Before vs. After Stratwings</p>
                <h3 className="mt-1 font-display text-xl font-bold text-on-dark">
                  Baseline vs. Post-Campaign Benchmark
                </h3>
              </div>

              <div className="flex items-center gap-4 text-xs text-on-dark-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-on-dark/45" aria-hidden="true" />
                  Before
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
                  After Stratwings
                </span>
              </div>
            </div>

            <div className="space-y-6">
              {client.results.beforeAfter.map((item) => {
                const maxVal = Math.max(item.beforeValue, item.afterValue, 1);
                const beforePct = Math.max(10, Math.round((item.beforeValue / maxVal) * 100));
                const afterPct = Math.max(16, Math.round((item.afterValue / maxVal) * 100));
                const multiplier =
                  item.beforeValue > 0
                    ? (item.afterValue / item.beforeValue).toFixed(1)
                    : null;

                return (
                  <div
                    key={item.label}
                    aria-label={`${item.label}: before ${item.beforeDisplay}, after ${item.afterDisplay}`}
                    className="space-y-2.5 border-t border-line-dark pt-5 first:border-t-0 first:pt-0"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-on-dark">
                        {item.label}
                      </span>
                      {multiplier ? (
                        <span className="rounded-full bg-accent/15 px-2.5 py-0.5 font-display text-xs font-bold text-accent">
                          {multiplier}x lift
                        </span>
                      ) : null}
                    </div>

                    {/* Before bar */}
                    <div className="grid grid-cols-12 items-center gap-3">
                      <span className="col-span-3 text-xs text-on-dark-muted sm:col-span-2">
                        Before
                      </span>
                      <div className="col-span-6 h-3 overflow-hidden rounded-full bg-white/10 sm:col-span-8">
                        <div
                          data-result-bar
                          style={{ width: `${beforePct}%` }}
                          className="h-full origin-left rounded-full bg-on-dark/45"
                        />
                      </div>
                      <span className="col-span-3 text-right font-display text-xs font-semibold tabular-nums text-on-dark-muted sm:col-span-2">
                        {item.beforeDisplay}
                      </span>
                    </div>

                    {/* After bar */}
                    <div className="grid grid-cols-12 items-center gap-3">
                      <span className="col-span-3 text-xs font-semibold text-on-dark sm:col-span-2">
                        After
                      </span>
                      <div className="col-span-6 h-3.5 overflow-hidden rounded-full bg-white/10 sm:col-span-8">
                        <div
                          data-result-bar
                          style={{ width: `${afterPct}%` }}
                          className="h-full origin-left rounded-full bg-accent"
                        />
                      </div>
                      <span className="col-span-3 text-right font-display text-sm font-bold tabular-nums text-accent sm:col-span-2">
                        {item.afterDisplay}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
