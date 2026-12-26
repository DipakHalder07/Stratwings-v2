"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import type { VideoAsset } from "@/types/common";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";
import { claimVideoAudio, VIDEO_AUDIO_CLAIM_EVENT } from "@/lib/video-audio";
import { LogoSkeleton } from "@/components/shared/LogoSkeleton";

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
