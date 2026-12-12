"use client";

import * as React from "react";
import type { VideoAsset } from "@/types/common";

interface FilmTheatreModalProps {
  video: VideoAsset | null;
  clientName?: string;
  onClose: () => void;
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const rounded = Math.floor(sec);
  const mins = Math.floor(rounded / 60);
  const secs = rounded % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

/**
 * Fullscreen black cinema theatre player matching Cuetone's minimal `.ft` player chrome:
 * Top bar (title + Close ×), bottom bar (Play/Pause, tabular time, scrubber, Sound toggle).
 */
export function FilmTheatreModal({
  video,
  clientName,
  onClose,
}: FilmTheatreModalProps) {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const scrubRef = React.useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = React.useState(true);
  const [isMuted, setIsMuted] = React.useState(false);
  const [currentTime, setCurrentTime] = React.useState(0);
  const [duration, setDuration] = React.useState(0);
  const [isSeeking, setIsSeeking] = React.useState(false);

  // Lock page scroll & close on Escape key while open
  React.useEffect(() => {
    if (!video) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === " ") {
        e.preventDefault();
        const vid = videoRef.current;
        if (!vid) return;
        if (vid.paused) {
          void vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [video, onClose]);

  if (!video) return null;

  const progress = duration > 0 ? Math.min(1, Math.max(0, currentTime / duration)) : 0;

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const seekToPointer = (clientX: number) => {
    const bar = scrubRef.current;
    const vid = videoRef.current;
    if (!bar || !vid || !Number.isFinite(vid.duration) || vid.duration <= 0) return;
    const rect = bar.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    vid.currentTime = ratio * vid.duration;
    setCurrentTime(vid.currentTime);
  };

  const label = clientName ? `${clientName} — ${video.title}` : video.title;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="fixed inset-0 z-[1300] flex flex-col justify-between bg-black text-white select-none"
    >
      {/* Fullscreen video container */}
      <div
        onClick={togglePlay}
        className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black"
      >
        <video
          ref={videoRef}
          key={video.url}
          src={video.url}
          poster={video.poster.src}
          autoPlay
          loop
          playsInline
          muted={isMuted}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onLoadedMetadata={(e) => {
            const vid = e.currentTarget;
            if (Number.isFinite(vid.duration)) setDuration(vid.duration);
          }}
          onTimeUpdate={(e) => {
            if (!isSeeking) setCurrentTime(e.currentTarget.currentTime);
          }}
          className="h-full w-full object-contain"
        />

        {!isPlaying ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/55 px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-white backdrop-blur-sm"
          >
            Paused — Click to resume
          </div>
        ) : null}
      </div>

      {/* Top Chrome Bar */}
      <div className="relative z-10 flex items-center justify-between gap-4 px-5 pt-5 mix-blend-difference sm:px-10 sm:pt-7">
        <span className="truncate text-xs font-medium uppercase tracking-[0.04em] text-white">
          {label}
        </span>
        <button
          type="button"
          onClick={onClose}
          className="shrink-0 cursor-pointer py-1 text-xs font-medium uppercase tracking-[0.04em] text-white underline-offset-4 hover:underline"
        >
          Close ×
        </button>
      </div>

      {/* Bottom Chrome Bar */}
      <div className="relative z-10 flex items-center gap-4 px-5 pb-6 mix-blend-difference sm:gap-8 sm:px-10 sm:pb-8">
        <button
          type="button"
          onClick={togglePlay}
          className="min-w-[3.8rem] shrink-0 cursor-pointer py-1 text-left text-xs font-medium uppercase tracking-[0.04em] text-white"
        >
          {isPlaying ? "Pause" : "Play"}
        </button>

        <span className="shrink-0 text-xs font-medium tabular-nums tracking-[0.02em] text-white">
          {formatSeconds(currentTime)} / {formatSeconds(duration)}
        </span>

        <div
          ref={scrubRef}
          role="slider"
          aria-label="Seek video"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(currentTime)}
          tabIndex={0}
          onPointerDown={(e) => {
            setIsSeeking(true);
            seekToPointer(e.clientX);
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (isSeeking) seekToPointer(e.clientX);
          }}
          onPointerUp={() => setIsSeeking(false)}
          className="group relative flex h-8 flex-1 cursor-pointer items-center"
        >
          <span className="relative block h-[2px] w-full bg-white/35">
            <span
              className="absolute inset-y-0 left-0 w-full origin-left bg-white"
              style={{ transform: `scaleX(${progress})` }}
            />
          </span>
        </div>

        <button
          type="button"
          onClick={toggleMute}
          className="shrink-0 cursor-pointer py-1 text-xs font-medium uppercase tracking-[0.04em] text-white"
        >
          {isMuted ? "Sound off" : "Sound on"}
        </button>
      </div>
    </div>
  );
}

