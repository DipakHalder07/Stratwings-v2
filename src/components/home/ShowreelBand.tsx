"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import type { VideoAsset } from "@/types/common";
import { useHasFinePointer } from "@/components/layout/CustomCursor";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";
import { claimVideoAudio, VIDEO_AUDIO_CLAIM_EVENT } from "@/lib/video-audio";
import { getGsap } from "@/lib/gsap";
import { LogoSkeleton } from "@/components/shared/LogoSkeleton";

interface ShowreelBandProps {
  showreel: VideoAsset;
  variant?: "full" | "hero-reel";
}

function formatClock(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

interface CinemaSeekBarProps {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  isPlaying: boolean;
  duration: number;
  onSeek: (time: number) => void;
}

function CinemaSeekBar({
  videoRef,
  isPlaying,
  duration,
  onSeek,
}: CinemaSeekBarProps) {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [currentTime, setCurrentTime] = React.useState(0);
  const [dragging, setDragging] = React.useState(false);

  const pct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  React.useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    const sync = () => setCurrentTime(vid.currentTime);
    vid.addEventListener("timeupdate", sync);
    vid.addEventListener("seeked", sync);

    let rafId = 0;
    if (isPlaying) {
      const loop = () => {
        sync();
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      vid.removeEventListener("timeupdate", sync);
      vid.removeEventListener("seeked", sync);
    };
  }, [videoRef, isPlaying]);

  const timeFromClientX = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || !rect.width || duration <= 0) return 0;
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    return ratio * duration;
  };

  const commitSeek = (nextTime: number) => {
    if (duration <= 0) return;
    const clamped = Math.min(duration, Math.max(0, nextTime));
    onSeek(clamped);
    setCurrentTime(clamped);
  };

  return (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={0}
      aria-label="Seek showreel timeline"
      aria-valuemin={0}
      aria-valuemax={Math.round(duration)}
      aria-valuenow={Math.round(currentTime)}
      aria-valuetext={`${formatClock(currentTime)} of ${formatClock(duration)}`}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        setDragging(true);
        commitSeek(timeFromClientX(e.clientX));
      }}
      onPointerMove={(e) => {
        if (dragging) commitSeek(timeFromClientX(e.clientX));
      }}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      onKeyDown={(e) => {
        const deltaMap: Record<string, number> = {
          ArrowRight: 5,
          ArrowUp: 5,
          ArrowLeft: -5,
          ArrowDown: -5,
        };
        if (e.key in deltaMap) {
          e.preventDefault();
          commitSeek(currentTime + deltaMap[e.key]);
        } else if (e.key === "Home") {
          e.preventDefault();
          commitSeek(0);
        } else if (e.key === "End") {
          e.preventDefault();
          commitSeek(duration);
        }
      }}
      className="group relative flex h-8 min-w-0 flex-1 touch-none items-center cursor-pointer"
    >
      <span className="h-0.5 w-full rounded-full bg-white/25" />
      <span
        className="absolute left-0 h-0.5 rounded-full bg-white"
        style={{ width: `${pct}%` }}
      />
      <span
        className={`absolute size-2.5 -translate-x-1/2 rounded-full bg-white ${
          dragging ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
        }`}
        style={{ left: `${pct}%` }}
      />
    </div>
  );
}

interface ShowreelModalProps {
  video: VideoAsset;
  hasFinePointer: boolean;
  onClose: () => void;
}

export function ShowreelModal({ video, hasFinePointer, onClose }: ShowreelModalProps) {
  const modalVideoRef = React.useRef<HTMLVideoElement>(null);
  const idleTimerRef = React.useRef<number>(0);
  const userPausedRef = React.useRef(false);
  const onCloseRef = React.useRef(onClose);
  const modalPlayerId = React.useId();
  const { stopScroll, startScroll } = useSmoothScroll();

  React.useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const [isPlaying, setIsPlaying] = React.useState(true);
  const [muted, setMuted] = React.useState(false);
  const [duration, setDuration] = React.useState(0);
  const [hudVisible, setHudVisible] = React.useState(true);
  const [videoReady, setVideoReady] = React.useState(false);

  const attemptModalPlay = React.useCallback((el: HTMLVideoElement | null) => {
    if (!el || userPausedRef.current) return;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch((err: unknown) => {
        const name = err instanceof DOMException ? err.name : "";
        if (name === "AbortError") return;
        if (!el.muted) {
          el.muted = true;
          setMuted(true);
          el.play().catch(() => {});
        }
      });
    }
  }, []);

  const bumpHud = React.useCallback(() => {
    setHudVisible(true);
    window.clearTimeout(idleTimerRef.current);
    idleTimerRef.current = window.setTimeout(() => {
      if (modalVideoRef.current && !modalVideoRef.current.paused) {
        setHudVisible(false);
      }
    }, 2600);
  }, []);

  const togglePlay = React.useCallback(() => {
    const vid = modalVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      userPausedRef.current = false;
      attemptModalPlay(vid);
    } else {
      userPausedRef.current = true;
      vid.pause();
    }
    bumpHud();
  }, [attemptModalPlay, bumpHud]);

  const toggleMute = React.useCallback(() => {
    const vid = modalVideoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    if (!vid.muted) {
      claimVideoAudio(modalPlayerId);
    }
    setMuted(vid.muted);
    bumpHud();
  }, [bumpHud, modalPlayerId]);

  React.useEffect(() => {
    const onAudioClaim = (event: Event) => {
      const detail = (event as CustomEvent<{ id: string }>).detail;
      if (!detail || detail.id === modalPlayerId) return;
      if (modalVideoRef.current) {
        modalVideoRef.current.muted = true;
      }
      setMuted(true);
    };

    window.addEventListener(VIDEO_AUDIO_CLAIM_EVENT, onAudioClaim);
    return () => {
      window.removeEventListener(VIDEO_AUDIO_CLAIM_EVENT, onAudioClaim);
    };
  }, [modalPlayerId]);

  React.useEffect(() => {
    stopScroll();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    claimVideoAudio(modalPlayerId);
    userPausedRef.current = false;

    const vid = modalVideoRef.current;
    if (vid) {
      vid.currentTime = 0;
      vid.muted = false;
      attemptModalPlay(vid);
    }
    idleTimerRef.current = window.setTimeout(() => {
      if (modalVideoRef.current && !modalVideoRef.current.paused) {
        setHudVisible(false);
      }
    }, 2600);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onCloseRef.current();
      } else if (e.key === " ") {
        e.preventDefault();
        togglePlay();
      } else if (e.key === "m" || e.key === "M") {
        toggleMute();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(idleTimerRef.current);
      document.body.style.overflow = prevOverflow;
      startScroll();
    };
  }, [attemptModalPlay, modalPlayerId, startScroll, stopScroll, toggleMute, togglePlay]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onPointerMove={bumpHud}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black text-white select-none"
    >
      <video
        ref={modalVideoRef}
        src={video.url}
        poster={video.poster.src}
        autoPlay
        playsInline
        preload="auto"
        onPlay={() => {
          userPausedRef.current = false;
          setIsPlaying(true);
          setVideoReady(true);
        }}
        onPlaying={() => {
          userPausedRef.current = false;
          setIsPlaying(true);
          setVideoReady(true);
        }}
        onPause={(e) => {
          setIsPlaying(false);
          setHudVisible(true);
          if (e.currentTarget.readyState >= 2) {
            setVideoReady(true);
          }
        }}
        onEnded={() => {
          setIsPlaying(false);
          setHudVisible(true);
        }}
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration || 0);
          if (e.currentTarget.readyState >= 2) {
            setVideoReady(true);
            if (e.currentTarget.paused) attemptModalPlay(e.currentTarget);
          }
        }}
        onLoadedData={(e) => {
          setVideoReady(true);
          if (e.currentTarget.paused) attemptModalPlay(e.currentTarget);
        }}
        onCanPlay={(e) => {
          setVideoReady(true);
          if (e.currentTarget.paused) attemptModalPlay(e.currentTarget);
        }}
        onCanPlayThrough={(e) => {
          setVideoReady(true);
          if (e.currentTarget.paused) attemptModalPlay(e.currentTarget);
        }}
        onTimeUpdate={() => {
          if (!videoReady) setVideoReady(true);
        }}
        onWaiting={(e) => {
          if (!e.currentTarget.paused && e.currentTarget.readyState < 3) {
            setVideoReady(false);
          }
        }}
        onError={() => setVideoReady(true)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
        className="size-full object-contain"
      />
      {!videoReady ? (
        <LogoSkeleton
          tone="dark"
          size="lg"
          label={`Loading ${video.title}`}
          className="z-[5]"
        />
      ) : null}

      {hasFinePointer ? (
        <button
          type="button"
          onClick={onClose}
          data-cursor-text="Close"
          data-cursor-style="glass"
          aria-label="Close video"
          className="absolute inset-0 z-10 size-full focus-visible:outline-offset-[-4px]"
        />
      ) : (
        <div
          aria-hidden="true"
          onClick={togglePlay}
          className="absolute inset-0 z-10 size-full"
        />
      )}

      {/* Frosted HUD overlay matching Schbang's minimal cinema controls */}
      <div
        className={`pointer-events-none absolute inset-0 z-20 ${
          hudVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          data-cursor="native"
          aria-label="Close showreel"
          className={`inline-flex items-center justify-center rounded-full border border-white/15 bg-white/15 text-white backdrop-blur-md hover:bg-white/25 cursor-pointer absolute top-[max(1rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))] size-11 ${
            hudVisible ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <X className="size-4" aria-hidden="true" />
        </button>

        <div
          data-cursor="native"
          className={`absolute inset-x-0 bottom-0 flex items-center gap-4 bg-gradient-to-t from-black/60 to-transparent px-[max(1rem,3%)] pt-16 pb-[max(1.25rem,env(safe-area-inset-bottom),4vh)] lg:gap-8 ${
            hudVisible ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause showreel" : "Play showreel"}
            className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/15 text-white backdrop-blur-md hover:bg-white/25 cursor-pointer lg:size-14"
          >
            {isPlaying ? (
              <Pause className="size-5 fill-current" aria-hidden="true" />
            ) : (
              <Play className="ml-0.5 size-5 fill-current" aria-hidden="true" />
            )}
          </button>

          <CinemaSeekBar
            videoRef={modalVideoRef}
            isPlaying={isPlaying}
            duration={duration}
            onSeek={(nextTime) => {
              if (modalVideoRef.current) {
                modalVideoRef.current.currentTime = nextTime;
              }
            }}
          />

          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Unmute showreel" : "Mute showreel"}
            aria-pressed={muted}
            className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/15 text-white backdrop-blur-md hover:bg-white/25 cursor-pointer lg:size-14"
          >
            {muted ? (
              <VolumeX className="size-5" aria-hidden="true" />
            ) : (
              <Volume2 className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

export function ShowreelBand({
  showreel,
  variant = "full",
}: ShowreelBandProps) {
  const sectionRef = React.useRef<HTMLElement>(null);
  const frameRef = React.useRef<HTMLDivElement>(null);
  const inlineVideoRef = React.useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const hasFinePointer = useHasFinePointer();

  const [inView, setInView] = React.useState(true);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [posterReady, setPosterReady] = React.useState(false);
  const isHeroReel = variant === "hero-reel";

  // Scroll-scrubbed 0.9 -> 1.0 cinema scale on desktop (full-bleed band only)
  React.useEffect(() => {
    if (isHeroReel) return;
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const ctx = gsap.context(() => {
          if (!frameRef.current) return;
          gsap.fromTo(
            frameRef.current,
            { scale: 0.9 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                start: 0,
                end: 440,
                scrub: 0.65,
              },
            }
          );
        }, sectionRef);

        return () => ctx.revert();
      }
    );

    return () => mm.revert();
  }, [isHeroReel]);

  // Viewport visibility check for battery-friendly ambient reel loop
  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Control muted inline reel playback cleanly
  React.useEffect(() => {
    const vid = inlineVideoRef.current;
    if (!vid) return;

    vid.muted = true;
    const shouldPlay = inView && !modalOpen && !prefersReducedMotion;
    if (shouldPlay) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }

    return () => {
      vid.pause();
    };
  }, [inView, modalOpen, prefersReducedMotion]);

  const handleOpenModal = () => {
    inlineVideoRef.current?.pause();
    setModalOpen(true);
  };

  const handleCloseModal = React.useCallback(() => {
    setModalOpen(false);
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Showreel"
      className={
        isHeroReel
          ? "relative z-[1] w-full max-w-[300px] sm:max-w-[330px] lg:max-w-[350px]"
          : "relative z-[1]"
      }
    >
      <div
        ref={frameRef}
        className={
          isHeroReel
            ? "w-full"
            : "w-full origin-bottom lg:scale-90 will-change-transform"
        }
      >
        <div
          className={
            isHeroReel
              ? "relative aspect-[9/16] w-full overflow-hidden rounded-[24px] bg-black ring-1 ring-black/10 shadow-[0_24px_60px_-16px_rgba(14,14,17,0.22)]"
              : "relative aspect-[4/5] w-full overflow-hidden bg-black md:aspect-video"
          }
        >
          {!posterReady ? (
            <LogoSkeleton
              tone="dark"
              size={isHeroReel ? "md" : "lg"}
              label="Loading showreel preview"
            />
          ) : null}
          <Image
            src={showreel.poster.src}
            alt={showreel.poster.alt}
            fill
            priority
            loading="eager"
            sizes={isHeroReel ? "(min-width: 1024px) 350px, 330px" : "100vw"}
            onLoad={() => setPosterReady(true)}
            onError={() => setPosterReady(true)}
            className="object-cover scale-[1.36]"
          />

          {!prefersReducedMotion && showreel.provider === "mp4" ? (
            <video
              ref={inlineVideoRef}
              src={showreel.url}
              poster={showreel.poster.src}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              onCanPlay={(e) => {
                if (inView && !modalOpen && e.currentTarget.paused) {
                  e.currentTarget.muted = true;
                  e.currentTarget.play().catch(() => {});
                }
              }}
              className="pointer-events-none absolute inset-0 size-full object-cover scale-[1.36]"
            />
          ) : null}

          <button
            type="button"
            onClick={handleOpenModal}
            data-cursor-text="Play Reel"
            aria-label="Play showreel"
            className="absolute inset-0 z-[2] size-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-accent"
          >
            <span
              aria-hidden="true"
              className={
                isHeroReel
                  ? "flex size-14 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-md absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                  : "flex size-16 items-center justify-center rounded-full border border-white/15 bg-white/15 text-white backdrop-blur-md absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 md:hidden"
              }
            >
              <Play className="ml-0.5 size-5 fill-current" />
            </span>
          </button>
        </div>
      </div>

      {modalOpen ? (
        <ShowreelModal
          video={showreel}
          hasFinePointer={hasFinePointer}
          onClose={handleCloseModal}
        />
      ) : null}
    </section>
  );
}
