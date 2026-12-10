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
            "linear-gradient(135deg, #090E27 0%, #070B1E 48%, #0A1130 100%)",
        }}
      />

      {/* Primary luminous cobalt aura sweeping in from top-right */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 78% at 92% 24%, rgba(59, 114, 255, 0.56) 0%, rgba(34, 87, 235, 0.3) 40%, rgba(20, 48, 148, 0.1) 68%, transparent 84%)",
        }}
      />

      {/* Bright inner core highlight near right rim */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle 460px at 96% 18%, rgba(116, 165, 255, 0.32), rgba(34, 87, 235, 0.12) 48%, transparent 74%)",
        }}
      />

      {/* Upper-left & bottom-left subtle cobalt corner blooms */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 52% 56% at 6% 14%, rgba(34, 87, 235, 0.24), transparent 72%), radial-gradient(ellipse 60% 62% at 14% 88%, rgba(34, 87, 235, 0.3), transparent 72%)",
        }}
      />

      {/* Fine matte cosmic film-grain speckle across the entire backdrop */}
      <div
        className="absolute inset-0 opacity-[0.22] mix-blend-soft-light"
        style={{
          backgroundImage: GRAIN_SVG_DATA_URI,
          backgroundRepeat: "repeat",
          backgroundSize: "180px 180px",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.07] mix-blend-screen"
        style={{
          backgroundImage: GRAIN_SVG_DATA_URI,
          backgroundRepeat: "repeat",
          backgroundSize: "140px 140px",
        }}
      />
    </div>
  );
}

