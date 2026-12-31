"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface HoldLiquidButtonProps {
  href: string;
  label: string;
  holdingLabel?: string;
  holdDurationMs?: number;
  className?: string;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

/**
 * Press-and-hold liquid-fill CTA matching the hero weather palette:
 * - Rests with a subtle wave crest peeking along the bottom edge (translateY 115%)
 * - Holding fills smoothly over 1.0s with a continuously sloshing SVG wave crest
 * - Releasing early drains back in 0.24s; completing the hold navigates cleanly to `href`
 */
export function HoldLiquidButton({
  href,
  label,
  holdingLabel = "Keep holding",
  holdDurationMs = 1000,
  className,
}: HoldLiquidButtonProps) {
  const router = useRouter();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const completedRef = React.useRef(false);
  const pointerIdRef = React.useRef<number | null>(null);

  const [holding, setHolding] = React.useState(false);
  const [done, setDone] = React.useState(false);

  const active = holding || done;

  const startHold = () => {
    if (done) return;
    completedRef.current = false;
    setHolding(true);
  };

  const cancelHold = () => {
    pointerIdRef.current = null;
    if (!completedRef.current) {
      setHolding(false);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 || done) return;
    pointerIdRef.current = e.pointerId;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore capture errors on synthetic pointer events
    }
    startHold();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!holding || pointerIdRef.current !== e.pointerId) return;
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    const inside =
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom;
    if (!inside) {
      cancelHold();
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (pointerIdRef.current === e.pointerId) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if capture was already released
      }
    }
    cancelHold();
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "touch") {
      cancelHold();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.repeat) return;
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      startHold();
    }
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      cancelHold();
    }
  };

  const handleFillComplete = () => {
    if (holding && !completedRef.current) {
      completedRef.current = true;
      setHolding(false);
      setDone(true);
      router.push(href);
      window.setTimeout(() => {
        completedRef.current = false;
        setDone(false);
      }, 600);
    }
  };

  const holdSeconds = holdDurationMs / 1000;

  return (
    <motion.button
      ref={buttonRef}
      type="button"
      aria-label={label}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
      transition={{ type: "spring", stiffness: 500, damping: 30, mass: 0.6 }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={cancelHold}
      onPointerLeave={handlePointerLeave}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
      onBlur={cancelHold}
      className={cn(
        "relative inline-grid h-11 min-w-0 touch-none place-items-center overflow-hidden rounded-tl-[20px] rounded-tr-[5px] rounded-br-[20px] rounded-bl-[5px] border border-line bg-canvas px-5 font-display text-sm font-medium tracking-[-0.01em] text-ink select-none [-webkit-touch-callout:none] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
        className
      )}
    >
      {/* Clipped liquid surface container */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
      >
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={
            prefersReducedMotion
              ? { opacity: active ? 1 : 0, y: "0%" }
              : { opacity: 1, y: active ? "0%" : "115%" }
          }
          transition={
            active
              ? { duration: holdSeconds, ease: "linear" }
              : { duration: prefersReducedMotion ? 0.15 : 0.24, ease: EASE_OUT_EXPO }
          }
          onAnimationComplete={handleFillComplete}
          className="absolute inset-0 bg-[var(--hero-liquid,var(--bg-subtle))] text-[var(--hero-liquid,var(--bg-subtle))] transition-colors duration-[2500ms] will-change-[opacity,transform]"
        >
          {!prefersReducedMotion ? (
            <motion.svg
              viewBox="0 0 240 24"
              preserveAspectRatio="none"
              aria-hidden="true"
              initial={false}
              animate={active ? { x: ["0%", "-50%"] } : { x: "0%" }}
              transition={
                active
                  ? { duration: 1.1, ease: "linear", repeat: Infinity }
                  : { duration: 0.24, ease: EASE_OUT_EXPO, repeat: 0 }
              }
              className="absolute -top-5 left-0 h-6 w-[200%]"
            >
              <path
                d="M0 12C20 2 40 2 60 12s40 10 60 0 40-10 60 0 40 10 60 0v12H0Z"
                fill="currentColor"
              />
            </motion.svg>
          ) : null}
        </motion.span>
      </span>

      {/* Stacked labels share the same grid cell so width stays locked during hold */}
      <span className="relative z-10 grid place-items-center whitespace-nowrap">
        <motion.span
          animate={{ opacity: !holding || done ? 1 : 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.12, ease: EASE_OUT_EXPO }}
          className="col-start-1 row-start-1"
        >
          {label}
        </motion.span>
        <motion.span
          aria-hidden="true"
          animate={{ opacity: holding && !done ? 1 : 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.12, ease: EASE_OUT_EXPO }}
          className="col-start-1 row-start-1"
        >
          {holdingLabel}
        </motion.span>
      </span>
    </motion.button>
  );
}

