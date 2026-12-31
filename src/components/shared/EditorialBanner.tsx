import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { cn } from "@/lib/utils";
import { StratwingsMark } from "@/components/brand/StratwingsLogo";

interface EditorialBannerProps {
  heading: string;
  label: string;
  accentHex: string;
  photo: { src: string; alt: string; position?: string };
  priority?: boolean;
  sizes?: string;
  /** Corner radius and any outer spacing. */
  className?: string;
}

/**
 * 16:9 cover for Wings of the Month and the blog, matching `CaseStudyBanner`:
 * tinted panel with the StratWings mark and one heading beside an unobstructed photo.
 */
export function EditorialBanner({
  heading,
  label,
  accentHex,
  photo,
  priority = false,
  sizes = "(min-width: 1024px) 28vw, (min-width: 640px) 52vw, 55vw",
  className = "rounded-[12px]",
}: EditorialBannerProps) {
  return (
    <div
      data-theme-fixed
      className={cn(
        "@container relative aspect-video w-full overflow-hidden ring-1 ring-black/[0.06] dark:ring-white/10 select-none",
        className
      )}
    >
      <div className="flex h-full w-full">
        <div
          className="flex w-[43%] shrink-0 flex-col justify-between p-[5cqw] text-[#0E0E11]"
          style={{ backgroundColor: `color-mix(in srgb, ${accentHex} 12%, #FFFFFF)` }}
        >
          <StratwingsMark tone="mono" className="h-[min(8cqw,64px)] w-[min(6.8cqw,54px)]" />
          <div>
            <p className="font-display text-[min(5.8cqw,60px)] leading-[1.08] font-bold tracking-[-0.04em] text-balance">
              {heading}
            </p>
            <p className="mt-[min(2cqw,16px)] text-[clamp(11px,3cqw,22px)] leading-[1.35] text-[#3F3F46]">{label}</p>
          </div>
        </div>
        <div className="relative flex-1 bg-[#EFECE6]">
          <SkeletonImage
            src={photo.src}
            alt={photo.alt}
            fill
            priority={priority}
            loading={priority ? "eager" : "lazy"}
            sizes={sizes}
            className="object-cover"
            style={{ objectPosition: photo.position }}
            skeletonTone="light"
            skeletonSize="md"
          />
        </div>
      </div>
    </div>
  );
}
