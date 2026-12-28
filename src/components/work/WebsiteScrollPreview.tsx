"use client";

import * as React from "react";
import type { WebsitePortfolioItem } from "@data/portfolios";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { cn } from "@/lib/utils";

/** Seconds spent scrolling past one frame-height of page. */
const SECONDS_PER_SCREEN = 1.15;
const FRAME_RATIO = 675 / 1080;

interface WebsiteScrollPreviewProps {
  item: WebsitePortfolioItem;
  priority: boolean;
}

/**
 * Shows the top of a website, then glides to the footer on hover or keyboard focus. Touch screens
 * have no hover, so there it plays while the card is in view.
 * The hover motion was requested by the client and is an exception to the site's no-hover-motion rule.
 */
export function WebsiteScrollPreview({ item, priority }: WebsiteScrollPreviewProps) {
  const frameRef = React.useRef<HTMLDivElement>(null);
  const [touchPlaying, setTouchPlaying] = React.useState(false);

  React.useEffect(() => {
    const frame = frameRef.current;
    if (!frame || !window.matchMedia("(hover: none)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => setTouchPlaying(Boolean(entry?.isIntersecting)),
      { threshold: 0.85 }
    );
    io.observe(frame);
    return () => io.disconnect();
  }, []);

  const image = item.fullPage;
  const screens = image.height / image.width / FRAME_RATIO - 1;

  return (
    <div
      ref={frameRef}
      className="[container-type:size] relative aspect-[16/10] w-full overflow-hidden bg-[#e6e5e5]"
    >
      <div
        data-website-scroll
        style={
          {
            "--scroll-time": `${(screens * SECONDS_PER_SCREEN).toFixed(1)}s`,
            aspectRatio: `${image.width} / ${image.height}`,
          } as React.CSSProperties
        }
        className={cn(
          "relative w-full transition-transform duration-1000 ease-out motion-reduce:transition-none",
          "motion-safe:group-hover/site:translate-y-[calc(100cqh-100%)] motion-safe:group-hover/site:duration-[var(--scroll-time)] motion-safe:group-hover/site:ease-linear",
          "motion-safe:group-focus-visible/site:translate-y-[calc(100cqh-100%)] motion-safe:group-focus-visible/site:duration-[var(--scroll-time)] motion-safe:group-focus-visible/site:ease-linear",
          touchPlaying &&
            "motion-safe:translate-y-[calc(100cqh-100%)] motion-safe:duration-[var(--scroll-time)] motion-safe:ease-linear"
        )}
      >
        {/* Already a compressed WebP; re-encoding a 14,000px image per visit size is wasted work */}
        <SkeletonImage
          src={image.src}
          alt={image.alt}
          fill
          unoptimized
          loading={priority ? "eager" : "lazy"}
          skeletonTone="light"
          skeletonSize="md"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}
