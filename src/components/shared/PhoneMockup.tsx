import Image from "next/image";
import type { MediaAsset, VideoAsset } from "@/types/common";
import { VideoPlayer } from "@/components/shared/VideoPlayer";
import { cn } from "@/lib/utils";

interface PhoneMockupProps {
  video?: VideoAsset;
  image?: MediaAsset;
  /** Optional metadata props kept for API compatibility — intentionally omitted inside pure iPhone viewport */
  clientLabel?: string;
  caption?: string;
  viewsLabel?: string;
  instagramUrl?: string;
  className?: string;
}

/**
 * Realistic iPhone hardware frame (titanium bezel, side hardware buttons, Dynamic Island
 * with sapphire lens dot, and bottom iOS home bar) displaying clutter-free full-bleed media.
 */
export function PhoneMockup({
  video,
  image,
  className,
}: PhoneMockupProps) {
  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-[272px] select-none",
        className
      )}
    >
      {/* Left Hardware Buttons: Action + Volume Up + Volume Down */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[74px] -left-[2.5px] h-5 w-[3px] rounded-l-sm bg-gradient-to-b from-[#65656f] to-[#34343c]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[110px] -left-[2.5px] h-10 w-[3px] rounded-l-sm bg-gradient-to-b from-[#65656f] to-[#34343c]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[160px] -left-[2.5px] h-10 w-[3px] rounded-l-sm bg-gradient-to-b from-[#65656f] to-[#34343c]"
      />

      {/* Right Hardware Side Power Button */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[128px] -right-[2.5px] h-14 w-[3px] rounded-r-sm bg-gradient-to-b from-[#65656f] to-[#34343c]"
      />

      {/* Machined Titanium Chassis */}
      <div className="relative rounded-[3rem] bg-gradient-to-b from-[#4a4a54] via-[#27272e] to-[#1a1a20] p-[2.5px] shadow-[0_32px_72px_-20px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.22)]">
        {/* Glossy Obsidian Inner Display Gasket */}
        <div className="relative rounded-[2.82rem] bg-[#050507] p-[7px] ring-1 ring-white/10">
          {/* Active Edge-to-Edge OLED Screen */}
          <div className="relative aspect-[9/18.2] w-full overflow-hidden rounded-[2.4rem] bg-black">
            {/* Realistic iPhone Dynamic Island with Camera Lens */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-2.5 left-1/2 z-30 flex h-[18px] w-[76px] -translate-x-1/2 items-center justify-end rounded-full bg-black pr-[6px] shadow-[0_1px_2px_rgba(0,0,0,0.6)] ring-1 ring-white/[0.08]"
            >
              <span className="h-[7px] w-[7px] rounded-full bg-[#131b2e] ring-1 ring-[#2a3b63]/70" />
            </div>

            {video ? (
              <VideoPlayer
                video={{ ...video, viewsLabel: undefined, duration: undefined }}
                aspectRatio="9/16"
                playOnHover={video.provider === "mp4"}
                cleanPhoneFrame
                showCaption={false}
                className="!aspect-auto h-full w-full rounded-none border-0"
              />
            ) : image ? (
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="eager"
                sizes="272px"
                className="h-full w-full object-cover"
              />
            ) : null}

            {/* Realistic Bottom iOS Home Indicator */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 left-1/2 z-20 h-[4px] w-[82px] -translate-x-1/2 rounded-full bg-white/80 shadow-[0_1px_4px_rgba(0,0,0,0.45)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
