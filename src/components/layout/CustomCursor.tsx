"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [visible, setVisible] = React.useState(false);
  const [label, setLabel] = React.useState<string | null>(null);
  const [isInteractive, setIsInteractive] = React.useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 580, damping: 40, mass: 0.35 });
  const springY = useSpring(mouseY, { stiffness: 580, damping: 40, mass: 0.35 });

  React.useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    const handleMove = (event: PointerEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      const cursorEl = target?.closest<HTMLElement>("[data-cursor]");
      if (cursorEl) {
        const customLabel = cursorEl.getAttribute("data-cursor");
        setLabel(customLabel ? customLabel.toUpperCase() : null);
        setIsInteractive(true);
        return;
      }

      const clickable = target?.closest("a, button, [role='button'], input, select, textarea");
      setLabel(null);
      setIsInteractive(Boolean(clickable));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("pointerleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerleave", handleLeave);
    };
  }, [mouseX, mouseY]);

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[90] hidden lg:block"
      style={{
        x: springX,
        y: springY,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.14 }}
    >
      <motion.div
        className="-translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full font-display font-bold tracking-[0.12em] text-[10px]"
        animate={{
          width: label ? 76 : isInteractive ? 18 : 10,
          height: label ? 76 : isInteractive ? 18 : 10,
          backgroundColor: label
            ? "var(--accent)"
            : isInteractive
              ? "var(--accent)"
              : "#0E0E11",
          color: "#0E0E11",
        }}
        transition={{ type: "spring", stiffness: 460, damping: 30 }}
      >
        {label ? <span>{label}</span> : null}
      </motion.div>
    </motion.div>
  );
}
