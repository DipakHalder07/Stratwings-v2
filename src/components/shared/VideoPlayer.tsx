"use client";

import * as React from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { Play, Volume2, VolumeX, X } from "lucide-react";
import type { VideoAsset } from "@/types/common";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";
import { claimVideoAudio, VIDEO_AUDIO_CLAIM_EVENT } from "@/lib/video-audio";
import { LogoSkeleton } from "@/components/shared/LogoSkeleton";

interface VideoPlayerProps {
  video: VideoAsset;
  aspectRatio?: "16/9" | "9/16" | "4/3" | "1/1";
  playOnHover?: boolean;
  /** Silently autoplays muted in a loop for ambient showreels (honors prefers-reduced-motion) */
  autoPlayMutedLoop?: boolean;
  /** Clean edge-to-edge phone frame mode: no browser control bar, frosted minimal play button, zero badges/vignette */
  cleanPhoneFrame?: boolean;
  /** Clean Schbang hero showreel mode: borderless edge-to-edge film without badges, gradient vignette, or captions */
  cleanCinemaHero?: boolean;
  /** Responsive aspect override when cleanCinemaHero is enabled */
  customAspectClass?: string;
  priority?: boolean;
  className?: string;
  showCaption?: boolean;
}


function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    let videoId = parsed.searchParams.get("v");
    if (!videoId && parsed.hostname.includes("youtu.be")) {
      videoId = parsed.pathname.slice(1);
    }
    if (!videoId && parsed.pathname.includes("/shorts/")) {
      videoId = parsed.pathname.split("/shorts/")[1]?.split("/")[0] ?? null;
    }
    if (!videoId && parsed.pathname.includes("/embed/")) {
      videoId = parsed.pathname.split("/embed/")[1]?.split("/")[0] ?? null;
    }
    if (!videoId) return null;
    return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
  } catch {
    return null;
  }
}

function getVimeoEmbedUrl(url: string): string | null {
  const match = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (!match?.[1]) return null;
  return `https://player.vimeo.com/video/${match[1]}?autoplay=1&dnt=1&playsinline=1`;
}

export function VideoPlayer({
  video,
  aspectRatio = "16/9",
  playOnHover = false,
  autoPlayMutedLoop = false,
  cleanPhoneFrame = false,
  cleanCinemaHero = false,
  customAspectClass,
  priority = false,
  className,
  showCaption = true,
}: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [isHoverPreview, setIsHoverPreview] = React.useState(false);
  const [muted, setMuted] = React.useState(true);
  const [posterReady, setPosterReady] = React.useState(false);
  const [mediaReady, setMediaReady] = React.useState(false);
  const [inView, setInView] = React.useState(true);
  const prefersReducedMotion = useReducedMotion();
  const containerRef = React.useRef<HTMLDivElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const userPausedRef = React.useRef(false);
  const playerId = React.useId();

  const handleStopPlayback = React.useCallback(() => {
    videoRef.current?.pause();
    userPausedRef.current = false;
    setIsHoverPreview(false);
    setIsPlaying(false);
    setMediaReady(false);
  }, []);

  // Only run video while visible inside the screen/carousel viewport; stop when scrolled away
  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        setInView(visible);
        if (!visible) {
          videoRef.current?.pause();
          setIsHoverPreview(false);
          setIsPlaying(false);
          setMediaReady(false);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);

    const onVisibilityChange = () => {
      if (document.hidden) {
        videoRef.current?.pause();
        setIsHoverPreview(false);
        setIsPlaying(false);
        setMediaReady(false);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  const attemptPlay = React.useCallback((el: HTMLVideoElement | null) => {
    if (!el || userPausedRef.current) return;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch((err: unknown) => {
        const name = err instanceof DOMException ? err.name : "";
        if (name === "AbortError") return;
        // Fallback to muted playback if browser gesture activation expired while buffering
        if (!el.muted) {
          el.muted = true;
          setMuted(true);
          el.play().catch(() => {});
        }
      });
    }
  }, []);

  React.useEffect(() => {
    if (!isPlaying || video.provider !== "mp4") return;
    const el = videoRef.current;
    if (!el) return;
    el.muted = muted;
    attemptPlay(el);
  }, [attemptPlay, isPlaying, muted, video.provider]);

  // Auto-mute this video immediately whenever another video claims sound
  React.useEffect(() => {
    const onAudioClaim = (event: Event) => {
      const detail = (event as CustomEvent<{ id: string }>).detail;
      if (!detail || detail.id === playerId) return;
      if (videoRef.current) {
        videoRef.current.muted = true;
      }
      setMuted(true);
    };

    window.addEventListener(VIDEO_AUDIO_CLAIM_EVENT, onAudioClaim);
    return () => {
      window.removeEventListener(VIDEO_AUDIO_CLAIM_EVENT, onAudioClaim);
    };
  }, [playerId]);

  const toggleMute = React.useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      if (!next) {
        claimVideoAudio(playerId);
      }
      if (videoRef.current) {
        videoRef.current.muted = next;
      }
      return next;
    });
  }, [playerId]);

  const showAmbientLoop =
    autoPlayMutedLoop &&
    inView &&
    !isPlaying &&
    prefersReducedMotion !== true &&
    video.provider === "mp4";

  const aspectClass = {
    "16/9": "aspect-video",
    "9/16": "aspect-[9/16]",
    "4/3": "aspect-[4/3]",
    "1/1": "aspect-square",
  }[aspectRatio];

  const embedUrl = React.useMemo(() => {
    if (video.provider === "youtube") return getYouTubeEmbedUrl(video.url);
    if (video.provider === "vimeo") return getVimeoEmbedUrl(video.url);
    return null;
  }, [video.provider, video.url]);

  const handleStartPlayback = () => {
    claimVideoAudio(playerId);
    userPausedRef.current = false;
    setIsHoverPreview(false);
    setMediaReady(false);
    setMuted(false);
    setIsPlaying(true);
    trackEvent("video_play", {
      video_id: video.id,
      video_title: video.title,
      provider: video.provider,
    });
  };

  const handleMouseEnter = () => {
    if (!playOnHover || video.provider !== "mp4" || isPlaying) return;
    setMuted(true);
    setIsHoverPreview(true);
  };

  const handleMouseLeave = () => {
    if (!isHoverPreview) return;
    setIsHoverPreview(false);
    videoRef.current?.pause();
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative w-full overflow-hidden rounded-2xl bg-dark-elevated border border-line-dark/80",
        customAspectClass ?? aspectClass,
        className
      )}
    >
      {/* Active interactive playback */}
      {isPlaying ? (
        video.provider === "mp4" ? (
          <div className="relative h-full w-full">
            <video
              ref={videoRef}
              src={video.url}
              poster={video.poster.src}
              controls={!cleanPhoneFrame}
              autoPlay
              loop={cleanPhoneFrame}
              playsInline
              preload="auto"
              muted={muted}
              onClick={cleanPhoneFrame ? toggleMute : undefined}
              onLoadedMetadata={(e) => {
                if (e.currentTarget.readyState >= 2) {
                  setMediaReady(true);
                  if (e.currentTarget.paused) attemptPlay(e.currentTarget);
                }
              }}
              onLoadedData={(e) => {
                setMediaReady(true);
                if (e.currentTarget.paused) attemptPlay(e.currentTarget);
              }}
              onCanPlay={(e) => {
                setMediaReady(true);
                if (e.currentTarget.paused) attemptPlay(e.currentTarget);
              }}
              onCanPlayThrough={(e) => {
                setMediaReady(true);
                if (e.currentTarget.paused) attemptPlay(e.currentTarget);
              }}
              onPlay={() => {
                userPausedRef.current = false;
              }}
              onPlaying={() => {
                userPausedRef.current = false;
                setMediaReady(true);
              }}
              onTimeUpdate={() => {
                if (!mediaReady) setMediaReady(true);
              }}
              onPause={(e) => {
                if (!cleanPhoneFrame && !e.currentTarget.seeking && e.currentTarget.readyState >= 2) {
                  userPausedRef.current = true;
                }
                if (e.currentTarget.readyState >= 2) {
                  setMediaReady(true);
                }
              }}
              onWaiting={(e) => {
                if (!e.currentTarget.paused && e.currentTarget.readyState < 3) {
                  setMediaReady(false);
                }
              }}
              onError={() => setMediaReady(true)}
              className={cn(
                "h-full w-full object-cover",
                cleanPhoneFrame && "cursor-pointer"
              )}
            />
            {!mediaReady ? (
              <LogoSkeleton
                tone="dark"
                size={cleanPhoneFrame ? "md" : "lg"}
                label={`Loading ${video.title}`}
                className="z-10"
              />
            ) : null}
            {cleanPhoneFrame ? (
              <div className="absolute top-1/2 right-3 z-20 flex -translate-y-1/2 flex-col items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleStopPlayback}
                  aria-label={`Close ${video.title}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/65 text-white ring-1 ring-white/20 hover:bg-black/85 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={muted ? "Unmute video" : "Mute video"}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/65 text-white ring-1 ring-white/20 hover:bg-black/85 cursor-pointer"
                >
                  {muted ? (
                    <VolumeX className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleStopPlayback}
                aria-label={`Close ${video.title}`}
                className="absolute top-3 right-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-dark/80 text-on-dark backdrop-blur-sm hover:bg-accent hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        ) : embedUrl ? (
          <div className="relative h-full w-full">
            {!mediaReady ? (
              <LogoSkeleton
                tone="dark"
                size={cleanPhoneFrame ? "md" : "lg"}
                label={`Loading ${video.title}`}
                className="z-10"
              />
            ) : null}
            <iframe
              src={embedUrl}
              title={video.title}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              onLoad={() => setMediaReady(true)}
              className="h-full w-full border-0"
            />
            <button
              type="button"
              onClick={handleStopPlayback}
              aria-label={`Close ${video.title}`}
              className="absolute top-3 right-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-dark/85 text-on-dark backdrop-blur-sm hover:bg-accent hover:text-ink cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : null
      ) : (
        <>
          {!posterReady ? (
            <LogoSkeleton
              tone="dark"
              size={cleanPhoneFrame ? "sm" : "md"}
              label={`Loading ${video.title} preview`}
            />
          ) : null}
          {/* Poster image */}
          <Image
            src={video.poster.src}
            alt={video.poster.alt}
            width={video.poster.width}
            height={video.poster.height}
            priority={priority}
            loading="eager"
            onLoad={() => setPosterReady(true)}
            onError={() => setPosterReady(true)}
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 80vw, 1200px"
            className={cn(
              "relative z-[1] h-full w-full object-cover",
              cleanCinemaHero && "scale-[1.36]"
            )}
          />

          {/* Ambient muted loop OR hover preview for direct MP4 URLs */}
          {(showAmbientLoop || (isHoverPreview && video.provider === "mp4")) ? (
            <video
              ref={videoRef}
              src={video.url}
              poster={video.poster.src}
              autoPlay
              muted
              loop
              playsInline
              onCanPlay={(e) => {
                if (e.currentTarget.paused) {
                  e.currentTarget.muted = true;
                  e.currentTarget.play().catch(() => {});
                }
              }}
              className={cn(
                "absolute inset-0 z-[2] h-full w-full object-cover",
                cleanCinemaHero && "scale-[1.36]"
              )}
            />
          ) : null}

          {!cleanPhoneFrame && !cleanCinemaHero ? (
            <>
              {/* Subtle gradient vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-t from-dark/85 via-dark/20 to-dark/15"
              />

              {/* Top metadata pills */}
              <div className="pointer-events-none absolute top-3.5 right-3.5 left-3.5 z-[4] flex items-center justify-between gap-2">
                {video.viewsLabel ? (
                  <span className="rounded-full bg-dark/75 px-3 py-1 text-xs font-semibold text-on-dark backdrop-blur-md">
                    {video.viewsLabel}
                  </span>
                ) : (
                  <span />
                )}
                {video.duration ? (
                  <span className="rounded-full bg-dark/75 px-2.5 py-1 text-xs font-medium text-on-dark tabular-nums backdrop-blur-md">
                    {video.duration}
                  </span>
                ) : null}
              </div>
            </>
          ) : null}

          {/* Center play trigger */}
          <button
            type="button"
            onClick={handleStartPlayback}
            aria-label={`Play video: ${video.title}`}
            className="absolute inset-0 z-10 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-accent"
          >
            {cleanPhoneFrame ? (
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/35 bg-black/35 text-white backdrop-blur-md hover:bg-black/55">
                <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
              </span>
            ) : cleanCinemaHero ? (
              <span className="flex size-16 items-center justify-center rounded-full border border-white/15 bg-white/15 text-white backdrop-blur-md md:hidden">
                <Play className="ml-0.5 size-6 fill-current" aria-hidden="true" />
              </span>
            ) : (
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-ink shadow-[0_12px_36px_-6px_rgba(255,77,28,0.65)] sm:h-20 sm:w-20">
                <Play className="ml-1 h-6 w-6 fill-current sm:h-7 sm:w-7" aria-hidden="true" />
              </span>
            )}
          </button>

          {/* Bottom title bar */}
          {showCaption && !cleanCinemaHero ? (
            <div className="pointer-events-none absolute right-4 bottom-4 left-4 z-[4] flex items-end justify-between gap-3">
              <p className="font-display text-sm font-semibold text-on-dark sm:text-base">
                {video.title}
              </p>
              {isHoverPreview || showAmbientLoop ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-dark/80 px-2.5 py-1 text-[11px] text-on-dark-muted backdrop-blur-sm">
                  {muted ? (
                    <VolumeX className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <Volume2 className="h-3 w-3" aria-hidden="true" />
                  )}
                  {showAmbientLoop ? "Muted reel · Click for sound" : "Muted preview"}
                </span>
              ) : null}
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}

