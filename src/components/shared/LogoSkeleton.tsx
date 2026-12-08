import { cn } from "@/lib/utils";

export type LogoSkeletonTone = "dark" | "light";
export type LogoSkeletonSize = "sm" | "md" | "lg";

interface LogoSkeletonProps {
  /** Surface palette: 'dark' for video/reels/showreel frames, 'light' for editorial cards. */
  tone?: LogoSkeletonTone;
  /** Monogram dimensions scaled to container size. */
  size?: LogoSkeletonSize;
  /** Accessible status text (visually hidden). */
  label?: string;
  /** Additional container classes (e.g. rounded corners, positioning). */
  className?: string;
}

const SIZE_CLASSES: Record<LogoSkeletonSize, string> = {
  sm: "h-7 w-6",
  md: "h-10 w-8",
  lg: "h-14 w-12",
};

/**
 * Minimal, GPU-composited StratWings monogram skeleton loader for media surfaces
 * (reel video buffering, showreel playback, iframes, and editorial thumbnails).
 */
export function LogoSkeleton({
  tone = "dark",
  size = "md",
  label = "Loading media",
  className,
}: LogoSkeletonProps) {
  const isDark = tone === "dark";
  const fillColor = isDark ? "#FFFFFF" : "#0E0E11";

  return (
    <div
      role="status"
      aria-label={label}
      className={cn(
        "pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden select-none",
        isDark ? "bg-[#111114]" : "bg-[#ECEAE4]",
        className
      )}
    >
      {/* Sweeping diagonal shimmer band (GPU translate3d only, no backdrop-blur) */}
      <div
        aria-hidden="true"
        className="animate-skeleton-shimmer absolute inset-0 will-change-transform"
        style={{
          background: isDark
            ? "linear-gradient(105deg, transparent 0%, rgba(255,255,255,0.03) 36%, rgba(255,255,255,0.085) 50%, rgba(255,255,255,0.03) 64%, transparent 100%)"
            : "linear-gradient(105deg, transparent 0%, rgba(255,255,255,0.32) 36%, rgba(255,255,255,0.72) 50%, rgba(255,255,255,0.32) 64%, transparent 100%)",
        }}
      />

      {/* Centered StratWings folded-S monogram */}
      <svg
        aria-hidden="true"
        viewBox="37.5 1 40 47.5"
        fill="none"
        className={cn("animate-skeleton-mark relative z-10", SIZE_CLASSES[size])}
      >
        <path
          d="M 39.542969 22.253906 C 39.015625 20.710938 38.671875 18.945312 38.671875 17.21875 C 38.671875 15.496094 38.964844 13.832031 39.492188 12.304688 C 39.507812 12.269531 39.507812 12.238281 39.523438 12.207031 C 41.628906 6.457031 47.183594 2.222656 53.679688 2.140625 L 75.804688 2.140625 L 75.804688 32.316406 L 53.695312 32.316406 C 47.152344 32.234375 41.597656 28.066406 39.542969 22.253906 Z"
          fill={fillColor}
        />
        <g transform="translate(38, 16)">
          <path
            d="M 37.105469 10.613281 C 37.660156 12.144531 38.035156 13.902344 38.066406 15.628906 C 38.097656 17.355469 37.832031 19.019531 37.332031 20.558594 C 37.316406 20.59375 37.316406 20.625 37.300781 20.65625 C 35.300781 26.441406 29.820312 30.773438 23.328125 30.972656 L 1.203125 31.367188 L 0.667969 1.199219 L 22.773438 0.804688 C 29.316406 0.769531 34.949219 4.835938 37.105469 10.613281 Z"
            fill={fillColor}
            fillOpacity="0.62"
          />
        </g>
      </svg>

      <span className="sr-only">{label}</span>
    </div>
  );
}

