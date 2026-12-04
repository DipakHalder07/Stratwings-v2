"use client";

import * as React from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { MediaAsset } from "@/types/common";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";

interface LightboxProps {
  images: MediaAsset[];
  activeIndex: number | null;
  onIndexChange: (index: number | null) => void;
}

export function Lightbox({ images, activeIndex, onIndexChange }: LightboxProps) {
  const { stopScroll, startScroll } = useSmoothScroll();
  const isOpen = activeIndex !== null && images.length > 0;
  const currentIndex = activeIndex ?? 0;
  const currentImage = images[currentIndex];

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

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onIndexChange(null);
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-dark/92 backdrop-blur-md" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-[95] flex flex-col justify-between p-4 sm:p-8 focus:outline-none"
        >
          <Dialog.Title className="sr-only">
            {currentImage?.alt || "Gallery image viewer"}
          </Dialog.Title>

          {/* Top bar */}
          <div className="flex items-center justify-between text-on-dark">
            <span className="font-display text-sm font-semibold tabular-nums text-on-dark-muted">
              {currentIndex + 1} / {images.length}
            </span>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-dark bg-dark-elevated text-on-dark transition-colors hover:border-accent hover:text-accent cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          {/* Main image stage */}
          {currentImage ? (
            <div className="relative my-4 flex flex-1 items-center justify-center overflow-hidden">
              {images.length > 1 ? (
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous image"
                  className="absolute left-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-dark bg-dark/80 text-on-dark transition-colors hover:border-accent hover:bg-accent hover:text-ink cursor-pointer sm:left-2"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
              ) : null}

              <div className="relative flex max-h-[75vh] max-w-[92vw] items-center justify-center sm:max-w-[82vw]">
                <Image
                  src={currentImage.src}
                  alt={currentImage.alt}
                  width={currentImage.width}
                  height={currentImage.height}
                  sizes="90vw"
                  className="max-h-[75vh] w-auto rounded-2xl object-contain"
                />
              </div>

              {images.length > 1 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next image"
                  className="absolute right-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-dark bg-dark/80 text-on-dark transition-colors hover:border-accent hover:bg-accent hover:text-ink cursor-pointer sm:right-2"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          ) : null}

          {/* Caption */}
          <div className="min-h-6 text-center">
            {currentImage?.caption || currentImage?.alt ? (
              <p className="mx-auto max-w-2xl text-sm text-on-dark-muted">
                {currentImage.caption ?? currentImage.alt}
              </p>
            ) : null}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

