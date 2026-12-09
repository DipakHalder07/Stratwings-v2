"use client";

import * as React from "react";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { Maximize2 } from "lucide-react";
import type { MediaAsset } from "@/types/common";
import { Lightbox } from "@/components/shared/Lightbox";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { cn } from "@/lib/utils";

interface ClientGallerySectionProps {
  title: string;
  description?: string;
  images: MediaAsset[];
  className?: string;
}

export function ClientGallerySection({
  title,
  description = "Click any frame to open the full-screen lightbox (Esc / Arrow keys supported).",
  images,
  className,
}: ClientGallerySectionProps) {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

  if (images.length === 0) return null;

  const useTwoColGrid = images.length === 2 || images.length === 4;

  return (
    <section className={cn("border-b border-line bg-surface py-16 md:py-22", className)}>
      <div className="container-editorial">
        <SectionHeading
          title={title}
          description={description}
          className="mb-10"
        />

        {/* Editorial responsive gallery grid */}
        <div
          data-gsap-stagger-group
          className={cn(
            "grid gap-4 sm:grid-cols-2",
            useTwoColGrid ? "lg:grid-cols-2" : "lg:grid-cols-3"
          )}
        >
          {images.map((image, idx) => {
            const isHeroSpan = !useTwoColGrid && idx === 0 && images.length >= 3;
            return (
              <button
                key={`${image.src}-${idx}`}
                type="button"
                data-gsap-stagger-item
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "relative block w-full overflow-hidden rounded-2xl border border-line bg-subtle text-left cursor-pointer",
                  useTwoColGrid
                    ? "aspect-[16/10]"
                    : isHeroSpan
                      ? "sm:col-span-2 lg:col-span-2 aspect-[16/10]"
                      : "aspect-[4/3] lg:aspect-auto lg:min-h-[260px]"
                )}
              >
                <SkeletonImage
                  src={image.src}
                  alt={image.alt}
                  fill
                  skeletonTone="light"
                  skeletonSize="md"
                  sizes={
                    useTwoColGrid
                      ? "(max-width: 640px) 100vw, 50vw"
                      : isHeroSpan
                        ? "(max-width: 768px) 100vw, 66vw"
                        : "(max-width: 768px) 100vw, 33vw"
                  }
                  className={cn(
                    "object-cover",
                    image.objectPosition === "top"
                      ? "object-top"
                      : image.objectPosition === "bottom"
                        ? "object-bottom"
                        : "object-center"
                  )}
                />
                <span className="absolute right-3.5 bottom-3.5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-dark/80 text-on-dark backdrop-blur-sm">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <Lightbox
        images={images}
        activeIndex={activeIndex}
        onIndexChange={setActiveIndex}
      />
    </section>
  );
}

