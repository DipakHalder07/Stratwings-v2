import * as React from "react";
import { LogoSkeleton } from "@/components/shared/LogoSkeleton";
import { cn } from "@/lib/utils";

/** Wraps a whole loading layout: one sheen sweeps across every placeholder inside it. */
export function SkeletonSurface({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("skeleton-surface", className)}>{children}</div>;
}

/** Solid placeholder for a button, icon or photo. Size it with the same classes as the real element. */
export function SkeletonBlock({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return <div aria-hidden="true" className={cn("skeleton-bone", className)} style={style} />;
}

const WORD_LENGTHS = [6, 3, 8, 5, 7, 4, 9, 2];

function fillerText(chars: number): string {
  const words: string[] = [];
  for (let used = 0, i = 0; used < chars; i += 1) {
    const length = Math.min(WORD_LENGTHS[i % WORD_LENGTHS.length]!, chars - used);
    words.push("n".repeat(length));
    used += length + 1;
  }
  return words.join(" ");
}

/**
 * Text placeholder that wraps like real copy. Give it the typography classes of the text it stands
 * for and roughly its character count, and it takes the same height at every screen width.
 * The filler is CSS generated content, so it never reaches crawlers or screen readers.
 */
export function SkeletonText({ chars, className }: { chars: number; className?: string }) {
  return (
    <div aria-hidden="true" className={className}>
      <span className="skeleton-text" data-fill={fillerText(chars)} />
    </div>
  );
}

/** Mirrors `EditorialBanner` and `CaseStudyBanner`: tinted copy panel beside a photo. */
export function BannerSkeleton({ className = "rounded-[12px]" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "@container relative aspect-video w-full overflow-hidden ring-1 ring-black/[0.06] dark:ring-white/10",
        className
      )}
    >
      <div className="flex h-full w-full">
        <div className="flex w-[43%] shrink-0 flex-col justify-between bg-[#F4F4F5] p-[5cqw]">
          <SkeletonBlock className="h-[min(8cqw,64px)] w-[min(8cqw,64px)] rounded-[1.5cqw]" />
          <div className="space-y-[2cqw]">
            <SkeletonBlock className="h-[min(5cqw,52px)] w-4/5 rounded-[1cqw]" />
            <SkeletonBlock className="h-[clamp(8px,2.4cqw,18px)] w-3/5 rounded-[1cqw]" />
          </div>
        </div>
        <div className="relative flex-1">
          <LogoSkeleton tone="light" size="md" />
        </div>
      </div>
    </div>
  );
}
