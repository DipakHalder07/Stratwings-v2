import * as React from "react";
import { cn } from "@/lib/utils";

interface EditorialPageHeroProps {
  /** Headline lines rendered inside overflow-hidden split-line masks for GSAP entrance */
  lines: string[];
  subtitle?: React.ReactNode;
  eyebrow?: string;
  align?: "left" | "center";
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  /** Show the signature animated full-width hairline rule under the header */
  showHairline?: boolean;
  className?: string;
}

/**
 * Stark, airy agency page hero modeled after high-craft monochrome editorial rhythm:
 * generous top breathing room, bold split-line GSAP H1, crisp hairline divider, zero pill clutter.
 */
export function EditorialPageHero({
  lines,
  subtitle,
  eyebrow,
  align = "left",
  actions,
  aside,
  showHairline = true,
  className,
}: EditorialPageHeroProps) {
  const isCentered = align === "center";

  return (
    <section
      className={cn(
        "bg-canvas pt-14 pb-8 md:pt-20 md:pb-12 lg:pt-24",
        className
      )}
    >
      <div className="container-editorial">
        <div
          className={cn(
            aside ? "grid gap-8 lg:grid-cols-12 lg:items-end" : "",
            isCentered && !aside ? "mx-auto max-w-4xl text-center" : ""
          )}
        >
          <div className={cn(aside ? "lg:col-span-8" : "max-w-[960px]", isCentered && !aside ? "mx-auto" : "")}>
            {eyebrow ? (
              <p
                data-gsap-hero-fade
                className="type-eyebrow mb-4 text-ink-muted"
              >
                {eyebrow}
              </p>
            ) : null}

            <h1 className="type-hero text-ink">
              {lines.map((line, index) => (
                <span key={`${line}-${index}`} className="block overflow-hidden pb-[0.06em]">
                  <span data-gsap-line className="block">
                    {line}
                  </span>
                </span>
              ))}
            </h1>

            {subtitle ? (
              <div
                data-gsap-hero-fade
                className={cn(
                  "type-lead mt-5 text-ink-secondary",
                  isCentered ? "mx-auto max-w-2xl" : "max-w-2xl"
                )}
              >
                {subtitle}
              </div>
            ) : null}

            {actions ? (
              <div
                data-gsap-hero-fade
                className={cn(
                  "mt-8 flex flex-wrap items-center gap-3",
                  isCentered ? "justify-center" : ""
                )}
              >
                {actions}
              </div>
            ) : null}
          </div>

          {aside ? (
            <div data-gsap-hero-fade className="lg:col-span-4">
              {aside}
            </div>
          ) : null}
        </div>

        {showHairline ? (
          <div
            data-gsap-hairline
            aria-hidden="true"
            className="mt-10 h-px w-full bg-line md:mt-14"
          />
        ) : null}
      </div>
    </section>
  );
}

