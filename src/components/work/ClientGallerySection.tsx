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
  description,
  images,
  className,
}: ClientGallerySectionProps) {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

  if (images.length === 0) return null;

  return (
    <section className={cn("bg-surface py-16 md:py-20", className)}>
      <div className="container-editorial">
        <SectionHeading
          title={title}
          description={description}
          className="mb-8 lg:mb-10"
        />

        {/* Wide and narrow frames alternate, so each pair of rows mirrors the last */}
        <div
          data-gsap-stagger-group
          className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-y-10"
        >
          {images.map((image, idx) => {
            const isWide = idx % 4 === 0 || idx % 4 === 3;
            return (
              <button
                key={`${image.src}-${idx}`}
                type="button"
                data-gsap-stagger-item
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "block w-full text-left cursor-pointer",
                  isWide ? "lg:col-span-7" : "lg:col-span-5"
                )}
              >
                <span className="relative block aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-subtle lg:aspect-auto lg:h-80 xl:h-[420px]">
                  <SkeletonImage
                    src={image.src}
                    alt={image.alt}
                    fill
                    skeletonTone="light"
                    skeletonSize="md"
                    sizes={
                      isWide
                        ? "(min-width: 1024px) 54vw, (min-width: 640px) 46vw, 92vw"
                        : "(min-width: 1024px) 38vw, (min-width: 640px) 46vw, 92vw"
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
                </span>
                <span className="mt-3.5 flex items-start justify-between gap-4 text-[15px] font-medium text-ink">
                  {image.caption ?? image.alt}
                  <Maximize2 className="mt-1 h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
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

