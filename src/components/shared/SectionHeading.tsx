import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  tone?: "light" | "dark";
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  as = "h2",
  align = "left",
  tone = "light",
  action,
  className,
}: SectionHeadingProps) {
  const HeadingTag = as;
  const headingSize =
    as === "h1" ? "type-display-1" : as === "h2" ? "type-display-2" : "type-display-3";

  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center"
          ? "mx-auto max-w-3xl items-center text-center"
          : "md:flex-row md:items-end md:justify-between",
        className
      )}
    >
      <div className={cn(align === "left" && "max-w-3xl")}>
        {eyebrow ? (
          <p
            className={cn(
              "type-eyebrow inline-flex items-center gap-2",
              tone === "dark" ? "text-accent" : "text-accent-ink"
            )}
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-accent"
              aria-hidden="true"
            />
            {eyebrow}
          </p>
        ) : null}
        <HeadingTag
          className={cn(
            headingSize,
            eyebrow && "mt-3",
            tone === "dark" ? "text-on-dark" : "text-ink"
          )}
        >
          {title}
        </HeadingTag>
        {description ? (
          <p
            className={cn(
              "type-lead mt-4",
              tone === "dark" ? "text-on-dark-muted" : "text-ink-secondary"
            )}
          >
            {description}
          </p>
        ) : null}
      </div>

      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

