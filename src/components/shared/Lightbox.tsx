"use client";

import * as React from "react";
import Image from "next/image";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { MediaAsset } from "@/types/common";
import { cn } from "@/lib/utils";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";

interface LightboxProps {
  images: MediaAsset[];
  activeIndex: number | null;
  onIndexChange: (index: number | null) => void;
}

const CONTROL_CLASS =
  "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-dark-elevated text-on-dark hover:border-white hover:bg-white hover:text-ink focus-visible:outline-white cursor-pointer";

/** Small sources may grow to fill the stage, but only this far before they look soft. */
const MAX_UPSCALE = 1.5;
const SWIPE_THRESHOLD_PX = 48;

export function Lightbox({ images, activeIndex, onIndexChange }: LightboxProps) {
  const { stopScroll, startScroll } = useSmoothScroll();
  const isOpen = activeIndex !== null && images.length > 0;
  const currentIndex = activeIndex ?? 0;
  const currentImage = images[currentIndex];
  const hasMultiple = images.length > 1;

  // Real file proportions, since the declared width/height can differ from the file.
  const [loadedRatios, setLoadedRatios] = React.useState<Record<string, number>>({});
  const touchStart = React.useRef<{ x: number; y: number } | null>(null);
  const activeThumbRef = React.useCallback((node: HTMLButtonElement | null) => {
    const strip = node?.parentElement;
    if (!node || !strip) return;
    strip.scrollLeft = node.offsetLeft - (strip.clientWidth - node.clientWidth) / 2;
  }, []);

  const handlePrev = React.useCallback(() => {
    if (images.length <= 1) return;
    onIndexChange((currentIndex - 1 + images.length) % images.length);
  }, [currentIndex, images.length, onIndexChange]);

  const handleNext = React.useCallback(() => {
    if (images.length <= 1) return;
    onIndexChange((currentIndex + 1) % images.length);
  }, [currentIndex, images.length, onIndexChange]);

  React.useEffect(() => {
    if (isOpen) {
      stopScroll();
    } else {
      startScroll();
    }
    return () => startScroll();
  }, [isOpen, stopScroll, startScroll]);

  React.useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") handlePrev();
      if (event.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handlePrev, handleNext]);

  const handleTouchEnd = (event: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) < SWIPE_THRESHOLD_PX || Math.abs(dx) < Math.abs(dy)) return;
    if (dx > 0) handlePrev();
    else handleNext();
  };

  const closeOnBackdrop = (event: React.MouseEvent) => {
    if (event.target === event.currentTarget) onIndexChange(null);
  };

  const ratio = currentImage
    ? (loadedRatios[currentImage.src] ?? currentImage.width / currentImage.height)
    : 1;

  const prevButton = (
    <button
      type="button"
      onClick={handlePrev}
      aria-label="Previous image"
      className={CONTROL_CLASS}
    >
      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
    </button>
  );
  const nextButton = (
    <button
      type="button"
      onClick={handleNext}
      aria-label="Next image"
      className={CONTROL_CLASS}
    >
      <ChevronRight className="h-5 w-5" aria-hidden="true" />
    </button>
  );

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onIndexChange(null);
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-dark" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-[95] flex flex-col gap-4 p-4 focus:outline-none sm:gap-5 sm:px-8 sm:py-6"
        >
          <Dialog.Title className="sr-only">
            {currentImage?.alt || "Gallery image viewer"}
          </Dialog.Title>

          {/* Top bar */}
          <div className="flex shrink-0 items-center justify-between">
            <span className="font-display text-sm font-semibold tabular-nums text-on-dark">
              {currentIndex + 1}
              <span className="text-on-dark-muted"> / {images.length}</span>
            </span>
            <Dialog.Close asChild>
              <button type="button" aria-label="Close lightbox" className={CONTROL_CLASS}>
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          {/* Image stage: the photo fills the free space, with arrows beside it */}
          {currentImage ? (
            <div className="flex min-h-0 flex-1 items-center gap-6">
              {hasMultiple ? <div className="hidden sm:block">{prevButton}</div> : null}

              <div
                onClick={closeOnBackdrop}
                onTouchStart={(event) => {
                  touchStart.current =
                    event.touches.length === 1
                      ? { x: event.touches[0].clientX, y: event.touches[0].clientY }
                      : null;
                }}
                onTouchEnd={handleTouchEnd}
                className="flex h-full min-w-0 flex-1 items-center justify-center [container-type:size]"
              >
                <div
                  className="relative overflow-hidden rounded-xl bg-dark-elevated sm:rounded-2xl"
                  style={{
                    aspectRatio: ratio,
                    width: `min(100cqw, ${100 * ratio}cqh, ${currentImage.width * MAX_UPSCALE}px)`,
                  }}
                >
                  <SkeletonImage
                    key={currentImage.src}
                    src={currentImage.src}
                    alt={currentImage.alt}
                    fill
                    loading="eager"
                    sizes="(min-width: 640px) 86vw, 94vw"
                    draggable={false}
                    onLoad={(event) => {
                      const { naturalWidth, naturalHeight } = event.currentTarget;
                      if (!naturalWidth || !naturalHeight) return;
                      setLoadedRatios((prev) => ({
                        ...prev,
                        [currentImage.src]: naturalWidth / naturalHeight,
                      }));
                    }}
                    className="object-contain"
                    skeletonTone="dark"
                    skeletonSize="lg"
                  />
                </div>
              </div>

              {hasMultiple ? <div className="hidden sm:block">{nextButton}</div> : null}
            </div>
          ) : null}

          {/* Caption and thumbnails */}
          <div className="flex shrink-0 flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <div className="flex items-center justify-between gap-4 lg:min-w-0 lg:flex-1">
              <p className="line-clamp-2 min-w-0 text-sm font-medium leading-relaxed text-on-dark sm:text-base">
                {currentImage?.caption ?? currentImage?.alt}
              </p>
              {hasMultiple ? (
                <div className="flex shrink-0 gap-2 sm:hidden">
                  {prevButton}
                  {nextButton}
                </div>
              ) : null}
            </div>

            {hasMultiple ? (
              <div className="relative flex max-w-full gap-2 overflow-x-auto p-1 [scrollbar-width:none] lg:max-w-[50%] [&::-webkit-scrollbar]:hidden">
                {images.map((image, idx) => {
                  const isActive = idx === currentIndex;
                  return (
                    <button
                      key={`${image.src}-${idx}`}
                      ref={isActive ? activeThumbRef : undefined}
                      type="button"
                      onClick={() => onIndexChange(idx)}
                      aria-label={`Show image ${idx + 1} of ${images.length}`}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "relative h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-dark-elevated focus-visible:outline-white cursor-pointer sm:h-14 sm:w-20",
                        isActive ? "ring-2 ring-white" : "opacity-50 hover:opacity-100"
                      )}
                    >
                      <Image src={image.src} alt="" fill sizes="80px" className="object-cover" />
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
