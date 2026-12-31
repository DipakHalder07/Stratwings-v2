"use client";

import * as React from "react";
import Image, { type ImageProps } from "next/image";
import {
  LogoSkeleton,
  type LogoSkeletonSize,
  type LogoSkeletonTone,
} from "@/components/shared/LogoSkeleton";
import { cn } from "@/lib/utils";

interface SkeletonImageProps extends ImageProps {
  /** Surface tone of the brand skeleton backdrop while the image loads. */
  skeletonTone?: LogoSkeletonTone;
  /** Centered StratWings monogram size inside the skeleton. */
  skeletonSize?: LogoSkeletonSize;
  /** Screen reader status while loading. Usually unnecessary: the alt text is already there. */
  skeletonLabel?: string;
}

/**
 * Drop-in Next.js `Image` wrapper that renders a minimal `<LogoSkeleton />`
 * inside its `relative` container until the image finishes loading or errors.
 */
export function SkeletonImage({
  skeletonTone = "dark",
  skeletonSize = "md",
  skeletonLabel,
  className,
  onLoad,
  onError,
  alt,
  fill,
  ...rest
}: SkeletonImageProps) {
  const [loaded, setLoaded] = React.useState(false);

  const handleImgRef = React.useCallback((node: HTMLImageElement | null) => {
    if (node?.complete && node.naturalWidth > 0) {
      setLoaded(true);
    }
  }, []);

  return (
    <>
      {!loaded ? (
        <LogoSkeleton
          tone={skeletonTone}
          size={skeletonSize}
          label={skeletonLabel}
        />
      ) : null}
      <Image
        {...rest}
        ref={handleImgRef}
        alt={alt}
        fill={fill}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        onError={(e) => {
          setLoaded(true);
          onError?.(e);
        }}
        // Positioned and later in the DOM, so it paints over the skeleton without needing a z-index
        className={cn(!fill && "relative", className)}
      />
    </>
  );
}

