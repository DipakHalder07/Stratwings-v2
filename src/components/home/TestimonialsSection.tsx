"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, PlayCircle, Quote } from "lucide-react";
import type { TestimonialItem } from "@/types/home";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { VideoPlayer } from "@/components/shared/VideoPlayer";
import { cn } from "@/lib/utils";

interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const [index, setIndex] = React.useState(0);
  const active = testimonials[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  if (!active) return null;

  return (
    <section className="border-b border-line bg-surface py-20 md:py-28">
      <div className="container-editorial">
        <SectionHeading
          title="Stories from founders & brand leaders."
          description="Text and video testimonials from founders and brand leaders scaling with Stratwings."
          action={
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#0E0E11]/15 bg-white/85 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_10px_-2px_rgba(14,14,17,0.08)] backdrop-blur-sm hover:border-[#0E0E11]/35 hover:bg-white cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#0E0E11]/15 bg-white/85 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_10px_-2px_rgba(14,14,17,0.08)] backdrop-blur-sm hover:border-[#0E0E11]/35 hover:bg-white cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          }
          className="mb-10"
        />

        <div className="overflow-hidden rounded-[2rem] border border-[#0E0E11]/10 bg-gradient-to-b from-white to-[#F6F3ED] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_28px_60px_-32px_rgba(14,14,17,0.12)] sm:p-10 lg:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "grid gap-8 lg:items-center",
                active.kind === "video" && active.video ? "lg:grid-cols-12" : "lg:grid-cols-1"
              )}
            >
              <div className={cn(active.kind === "video" && active.video ? "lg:col-span-6" : "max-w-4xl")}>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="accentSoft">{active.metricBadge}</Badge>
                  <Badge variant="outline">{active.industry}</Badge>
                  {active.kind === "video" ? (
                    <Badge variant="dark">
                      <PlayCircle className="h-3 w-3 text-accent-on-dark" aria-hidden="true" />
                      Video Story
                    </Badge>
                  ) : null}
                </div>

                <Quote
                  className="mt-6 h-8 w-8 text-accent/60"
                  aria-hidden="true"
                />

                <blockquote className="mt-3 font-display text-2xl font-semibold leading-[1.3] tracking-tight text-ink sm:text-3xl">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>

                <div className="mt-6 border-t border-line pt-5">
                  <p className="font-display text-base font-bold text-ink">
                    {active.author}
                  </p>
                  <p className="text-sm text-ink-secondary">
                    {active.role} · {active.company}
                  </p>
                </div>
              </div>

              {active.kind === "video" && active.video ? (
                <div className="lg:col-span-6">
                  <VideoPlayer video={active.video} aspectRatio="16/9" />
                </div>
              ) : null}
            </motion.div>
          </AnimatePresence>

          {/* Selector tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <div className="flex flex-wrap items-center gap-2">
              {testimonials.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-[10px] border px-4 py-1.5 font-display text-xs font-semibold cursor-pointer",
                    idx === index
                      ? "border-[#2B2B31] bg-gradient-to-b from-[#2B2B31] to-[#111114] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(0,0,0,0.48)]"
                      : "border-[#0E0E11]/15 bg-white text-ink-secondary shadow-[0_2px_6px_-2px_rgba(0,0,0,0.06)] hover:border-[#0E0E11]/40 hover:text-ink"
                  )}
                >
                  {item.kind === "video" ? (
                    <PlayCircle
                      className={cn(
                        "h-3.5 w-3.5",
                        idx === index ? "text-accent-on-dark" : "text-accent"
                      )}
                      aria-hidden="true"
                    />
                  ) : null}
                  <span>{item.company.split(",")[0]}</span>
                </button>
              ))}
            </div>

            <span className="font-display text-xs font-bold tabular-nums text-ink-muted">
              {String(index + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

