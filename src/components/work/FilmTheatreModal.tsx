"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { getGsap } from "@/lib/gsap";
import type { VideoAsset } from "@/types/common";

export interface SourceRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface FilmTheatreModalProps {
  video: VideoAsset | null;
  clientName?: string;
  originRect?: SourceRect | null;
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
 * Fullscreen black cinema theatre player matching Cuetone's `.ft` player:
 * FLIP-expands `.ft__box` smoothly from clicked preview card rect to full viewport,
 * with top bar (title + Close ×) and bottom bar (Play/Pause, tabular time, scrubber, Sound toggle).
 */
export function FilmTheatreModal({
  video,
  clientName,
  originRect,
  onClose,
}: FilmTheatreModalProps) {
  const backdropRef = React.useRef<HTMLDivElement>(null);
  const boxRef = React.useRef<HTMLDivElement>(null);
  const chromeTopRef = React.useRef<HTMLDivElement>(null);
  const chromeBottomRef = React.useRef<HTMLDivElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const scrubRef = React.useRef<HTMLDivElement>(null);
  const isClosingRef = React.useRef(false);

  const [isPlaying, setIsPlaying] = React.useState(true);
  const [isMuted, setIsMuted] = React.useState(false);
  const [currentTime, setCurrentTime] = React.useState(0);
  const [duration, setDuration] = React.useState(0);
  const [isSeeking, setIsSeeking] = React.useState(false);

  const handleAnimatedClose = React.useCallback(() => {
    if (isClosingRef.current) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const box = boxRef.current;
    const backdrop = backdropRef.current;

    if (prefersReduced || !box || !originRect) {
      onClose();
      return;
    }

    isClosingRef.current = true;
    const { gsap } = getGsap();
    const chromeEls = [chromeTopRef.current, chromeBottomRef.current].filter(Boolean);

    if (chromeEls.length > 0) {
      gsap.to(chromeEls, { opacity: 0, duration: 0.18, ease: "power2.out" });
    }
    if (backdrop) {
      gsap.to(backdrop, { opacity: 0, duration: 0.42, ease: "power2.inOut" });
    }
    gsap.to(box, {
      top: originRect.top,
      left: originRect.left,
      width: originRect.width,
      height: originRect.height,
      borderRadius: 12,
      duration: 0.48,
      ease: "power3.inOut",
      onComplete: () => {
        isClosingRef.current = false;
        onClose();
      },
    });
  }, [onClose, originRect]);

  // Cuetone FLIP entrance from clicked card rect + keyboard controls
  React.useEffect(() => {
    if (!video) return;
    isClosingRef.current = false;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleAnimatedClose();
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

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const box = boxRef.current;
      const backdrop = backdropRef.current;
      const chromeEls = [chromeTopRef.current, chromeBottomRef.current].filter(Boolean);

      if (box && originRect) {
        gsap.fromTo(
          box,
          {
            top: originRect.top,
            left: originRect.left,
            width: originRect.width,
            height: originRect.height,
            borderRadius: 12,
          },
          {
            top: 0,
            left: 0,
            width: window.innerWidth,
            height: window.innerHeight,
            borderRadius: 0,
            duration: 0.58,
            ease: "power4.inOut",
            clearProps: "top,left,width,height,borderRadius",
          }
        );
      }
      if (backdrop) {
        gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" });
      }
      if (chromeEls.length > 0) {
        gsap.fromTo(
          chromeEls,
          { opacity: 0 },
          { opacity: 1, duration: 0.35, delay: 0.3, ease: "power2.out" }
        );
      }
    });

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      mm.revert();
    };
  }, [video, originRect, handleAnimatedClose]);

  if (!video || typeof document === "undefined") return null;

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

  const label =
    clientName && !video.title.startsWith(`${clientName}:`)
      ? `${clientName} — ${video.title}`
      : video.title;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="fixed inset-0 z-[1300] flex flex-col justify-between text-white select-none"
    >
      {/* Pure black theatre backdrop */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-black"
      />

      {/* Expanding .ft__box film container */}
      <div
        ref={boxRef}
        onClick={togglePlay}
        className="fixed inset-0 flex cursor-pointer items-center justify-center overflow-hidden bg-black"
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
      <div
        ref={chromeTopRef}
        className="relative z-10 flex items-center justify-between gap-4 px-5 pt-5 sm:px-10 sm:pt-7"
      >
        <span className="truncate text-xs font-medium uppercase tracking-[0.04em] text-white">
          {label}
        </span>
        <button
          type="button"
          onClick={handleAnimatedClose}
          className="shrink-0 cursor-pointer py-1 text-xs font-medium uppercase tracking-[0.04em] text-white underline-offset-4 hover:underline"
        >
          Close ×
        </button>
      </div>

      {/* Bottom Chrome Bar */}
      <div
        ref={chromeBottomRef}
        className="relative z-10 flex items-center gap-4 px-5 pb-6 sm:gap-8 sm:px-10 sm:pb-8"
      >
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
          className="relative flex h-8 flex-1 cursor-pointer items-center"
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
    </div>,
    document.body
  );
}
