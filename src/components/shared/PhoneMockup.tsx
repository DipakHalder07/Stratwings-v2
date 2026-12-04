import Image from "next/image";
import { Eye } from "lucide-react";
import type { MediaAsset, VideoAsset } from "@/types/common";
import { VideoPlayer } from "@/components/shared/VideoPlayer";
import { InstagramLogoIcon } from "@/components/ui/SocialIcons";
import { cn } from "@/lib/utils";

interface PhoneMockupProps {
  video?: VideoAsset;
  image?: MediaAsset;
  clientLabel?: string;
  caption?: string;
  viewsLabel?: string;
  instagramUrl?: string;
  className?: string;
}

export function PhoneMockup({
  video,
  image,
  clientLabel,
  caption,
  viewsLabel,
  instagramUrl,
  className,
}: PhoneMockupProps) {
  const effectiveInstagramUrl = instagramUrl ?? video?.instagramUrl;
  const effectiveViews = viewsLabel ?? video?.viewsLabel;
  const effectiveCaption = caption ?? video?.title;

  return (
    <div
      className={cn(
        "group relative mx-auto w-full max-w-[290px] rounded-[2.4rem] border-[6px] border-[#1f1f26] bg-[#0a0a0d] p-2 shadow-[0_24px_60px_-20px_rgba(14,14,17,0.55)] transition-transform duration-300 hover:-translate-y-1",
        className
      )}
    >
      {/* Dynamic island / speaker notch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 left-1/2 z-30 h-4 w-20 -translate-x-1/2 rounded-full bg-[#0a0a0d]"
      />

      {/* Screen */}
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[1.85rem] bg-dark-elevated">
        {video ? (
          <VideoPlayer
            video={{ ...video, viewsLabel: undefined, duration: undefined }}
            aspectRatio="9/16"
            playOnHover={video.provider === "mp4"}
            showCaption={false}
            className="h-full rounded-none border-0"
          />
        ) : image ? (
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="290px"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : null}

        {/* Top overlay strip */}
        <div className="pointer-events-none absolute top-8 right-3 left-3 z-20 flex items-center justify-between gap-2">
          {clientLabel ? (
            <span className="truncate rounded-full bg-dark/75 px-2.5 py-1 text-[11px] font-semibold text-on-dark backdrop-blur-md">
              {clientLabel}
            </span>
          ) : (
            <span />
          )}
          {effectiveViews ? (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold text-ink">
              <Eye className="h-3 w-3" aria-hidden="true" />
              {effectiveViews}
            </span>
          ) : null}
        </div>

        {/* Bottom overlay caption + Instagram link */}
        {effectiveCaption || effectiveInstagramUrl ? (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-dark/95 via-dark/60 to-transparent p-3.5 pt-10">
            <div className="flex items-end justify-between gap-2">
              {effectiveCaption ? (
                <p className="line-clamp-2 font-display text-xs font-semibold leading-snug text-on-dark">
                  {effectiveCaption}
                </p>
              ) : null}
              {effectiveInstagramUrl ? (
                <a
                  href={effectiveInstagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${effectiveCaption ?? clientLabel ?? "post"} on Instagram`}
                  className="pointer-events-auto inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-on-dark/15 text-on-dark backdrop-blur-md transition-colors hover:bg-accent hover:text-ink"
                >
                  <InstagramLogoIcon className="h-4 w-4" />
                </a>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

