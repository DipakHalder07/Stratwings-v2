import * as React from "react";

const GRAIN_SVG_DATA_URI = `url("data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E")`;

/**
 * Deep midnight-blue cosmic atmosphere with soft corner/edge #2257EB radial blooms
 * and fine tactile matte grain matching our Stratwings blue palette.
 */
export function CosmicBlueBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Deep midnight-indigo base wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #070B20 0%, #050817 50%, #09102C 100%)",
        }}
      />

      {/* Primary luminous cobalt aura sweeping in from top-right */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 78% at 92% 20%, rgba(59, 114, 255, 0.54) 0%, rgba(34, 87, 235, 0.28) 40%, rgba(20, 48, 148, 0.08) 68%, transparent 84%)",
        }}
      />

      {/* Bright inner core highlight near right rim */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle 460px at 96% 16%, rgba(120, 168, 255, 0.34), rgba(34, 87, 235, 0.12) 48%, transparent 74%)",
        }}
      />

      {/* Subtle centered stage glow behind hardware frames + upper-left & bottom-left blooms */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 52% 48% at 50% 56%, rgba(34, 87, 235, 0.16), transparent 72%), radial-gradient(ellipse 52% 56% at 6% 14%, rgba(34, 87, 235, 0.24), transparent 72%), radial-gradient(ellipse 60% 62% at 14% 88%, rgba(34, 87, 235, 0.3), transparent 72%)",
        }}
      />

      {/* Fine matte cosmic film-grain speckle across the entire backdrop */}
      <div
        className="absolute inset-0 opacity-[0.24] mix-blend-soft-light"
        style={{
          backgroundImage: GRAIN_SVG_DATA_URI,
          backgroundRepeat: "repeat",
          backgroundSize: "180px 180px",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.075] mix-blend-screen"
        style={{
          backgroundImage: GRAIN_SVG_DATA_URI,
          backgroundRepeat: "repeat",
          backgroundSize: "140px 140px",
        }}
      />
    </div>
  );
}
