import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  description?: string;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  tone?: "light" | "dark";
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeading({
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
        <HeadingTag
          data-gsap-split
          className={cn(
            headingSize,
            tone === "dark" ? "text-on-dark" : "text-ink"
          )}
        >
          {title}
        </HeadingTag>
        {description ? (
          <p
            data-gsap-reveal
            className={cn(
              "type-lead mt-4",
              tone === "dark" ? "text-on-dark-muted" : "text-ink-secondary"
            )}
          >
            {description}
          </p>
        ) : null}
      </div>

      {action ? <div data-gsap-reveal className="shrink-0">{action}</div> : null}
    </div>
  );
}

