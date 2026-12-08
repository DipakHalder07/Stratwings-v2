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
  /** Accessible status label while loading. */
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
          label={skeletonLabel ?? (alt ? `Loading ${alt}` : "Loading image")}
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
        className={cn(fill ? "z-[1]" : "relative z-[1]", className)}
      />
    </>
  );
}

