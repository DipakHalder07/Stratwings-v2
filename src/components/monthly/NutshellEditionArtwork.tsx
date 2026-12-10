"use client";

import * as React from "react";

export type NutshellPosterTheme =
  | "november"
  | "october"
  | "september"
  | "august"
  | "july"
  | "june";

interface NutshellEditionArtworkProps {
  theme: NutshellPosterTheme;
  editionLabel: string;
  className?: string;
}

/** Shared cracked walnut motif matching the editorial "Month In A Nutshell" poster identity */
function WalnutGraphic({
  gradId,
  x,
  y,
  scale = 1,
  rotate = 0,
}: {
  gradId: string;
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
}) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      <ellipse cx="64" cy="116" rx="52" ry="12" fill="#2A1708" fillOpacity="0.26" />
      {/* Upper cracked shell half */}
      <path
        d="M12 58 C12 22 44 4 82 12 C110 18 126 42 118 64 C94 52 38 50 12 58 Z"
        fill={`url(#${gradId})`}
      />
      {/* Upper shell organic texture ridges */}
      <path
        d="M28 44 C38 24 64 16 90 22 M22 52 C46 38 78 34 106 42 M46 28 C58 26 74 28 88 34"
        stroke="#5E3415"
        strokeWidth="2.6"
        strokeOpacity="0.45"
        strokeLinecap="round"
      />
      {/* Inner dark mouth cavity */}
      <path
        d="M12 58 C42 46 92 48 118 64 C104 78 38 82 12 58 Z"
        fill="#4A270E"
      />
      <ellipse cx="66" cy="65" rx="34" ry="8" fill="#8A5226" fillOpacity="0.7" />
      {/* Lower shell bowl */}
      <path
        d="M12 62 C36 78 92 80 118 66 C112 98 84 114 52 110 C24 106 10 86 12 62 Z"
        fill={`url(#${gradId})`}
      />
      {/* Lower shell texture */}
      <path
        d="M26 80 C48 92 80 92 104 78 M36 96 C56 104 78 102 94 92"
        stroke="#5E3415"
        strokeWidth="2.4"
        strokeOpacity="0.42"
        strokeLinecap="round"
      />
    </g>
  );
}

/**
 * Six bespoke 16:9 editorial poster illustrations for Stratwings "Month In A Nutshell",
 * giving each monthly edition its own joyful color palette and print-inspired visual identity.
 */
export function NutshellEditionArtwork({
  theme,
  editionLabel,
  className = "h-full w-full select-none",
}: NutshellEditionArtworkProps) {
  const uid = React.useId().replace(/:/g, "");
  const walnutId = `walnut-${theme}-${uid}`;

  const walnutDef = (
    <linearGradient id={walnutId} x1="12" y1="8" x2="118" y2="112" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stopColor="#E4AD74" />
      <stop offset="48%" stopColor="#B8763C" />
      <stop offset="100%" stopColor="#774118" />
    </linearGradient>
  );

  if (theme === "november") {
    return (
      <svg
        viewBox="0 0 800 450"
        fill="none"
        className={className}
        role="img"
        aria-label={`Month In A Nutshell ${editionLabel} poster artwork`}
      >
        <defs>
          {walnutDef}
          <pattern id={`nov-floral-${uid}`} width="64" height="64" patternUnits="userSpaceOnUse">
            <circle cx="32" cy="32" r="22" stroke="#F87171" strokeOpacity="0.24" strokeWidth="1.5" />
            <circle cx="32" cy="32" r="8" fill="#FDE047" fillOpacity="0.16" />
          </pattern>
        </defs>

        {/* Rich festive crimson background + floral border pattern */}
        <rect width="800" height="450" fill="#CE0E2D" />
        <rect width="800" height="450" fill={`url(#nov-floral-${uid})`} />

        {/* Gold filigree corner accents */}
        <rect x="18" y="18" width="764" height="414" rx="14" stroke="#F4C542" strokeWidth="3" strokeOpacity="0.85" />
        <rect x="28" y="28" width="744" height="394" rx="10" stroke="#F4C542" strokeWidth="1.2" strokeOpacity="0.55" />

        {/* Royal cobalt inner panel with arched dome on right */}
        <rect x="64" y="62" width="672" height="326" rx="10" fill="#1834C2" />
        <path
          d="M446 388 L446 218 C446 146 502 108 552 68 C602 108 658 146 658 218 L658 388 Z"
          fill="#102596"
          stroke="#F4C542"
          strokeWidth="3.5"
        />
        <path
          d="M462 388 L462 222 C462 162 508 126 552 92 C596 126 642 162 642 222 L642 388 Z"
          stroke="#F4C542"
          strokeWidth="1.4"
          strokeOpacity="0.6"
        />

        {/* Decorative blush lotus accents framing the arch */}
        <g fill="#F9A8D4" stroke="#F4C542" strokeWidth="1.2">
          <ellipse cx="440" cy="146" rx="18" ry="30" transform="rotate(-24 440 146)" />
          <ellipse cx="424" cy="162" rx="14" ry="24" transform="rotate(-48 424 162)" />
          <ellipse cx="666" cy="146" rx="18" ry="30" transform="rotate(24 666 146)" />
          <ellipse cx="682" cy="162" rx="14" ry="24" transform="rotate(48 682 162)" />
        </g>

        {/* Bold stacked festive title */}
        <text
          x="248"
          y="150"
          textAnchor="middle"
          fill="#FDE047"
          className="font-display text-[48px] font-extrabold tracking-[-0.03em]"
        >
          OUR
        </text>
        <text
          x="248"
          y="202"
          textAnchor="middle"
          fill="#FDE047"
          className="font-display text-[56px] font-extrabold tracking-[-0.03em]"
        >
          MONTH
        </text>
        <text
          x="248"
          y="238"
          textAnchor="middle"
          fill="#FFFFFF"
          className="font-serif text-[26px] font-semibold italic"
        >
          in a
        </text>

        {/* Arched red ribbon for NUTSHELL */}
        <path
          d="M112 254 Q248 228 384 254 L374 316 Q248 292 122 316 Z"
          fill="#E11D38"
          stroke="#FDE047"
          strokeWidth="2.5"
        />
        <text
          x="248"
          y="296"
          textAnchor="middle"
          fill="#FDE047"
          className="font-display text-[44px] font-extrabold tracking-[-0.02em]"
        >
          NUTSHELL
        </text>

        {/* Yellow angled edition ribbon */}
        <g transform="rotate(-6 248 346)">
          <rect x="148" y="328" width="200" height="36" rx="3" fill="#FDE047" />
          <text
            x="248"
            y="352"
            textAnchor="middle"
            fill="#9B1126"
            className="font-serif text-[16px] font-bold italic"
          >
            {editionLabel}
          </text>
        </g>

        {/* Cracked walnut centered inside the royal arch */}
        <WalnutGraphic gradId={walnutId} x={450} y={142} scale={1.58} rotate={-4} />
      </svg>
    );
  }

  if (theme === "october") {
    return (
      <svg
        viewBox="0 0 800 450"
        fill="none"
        className={className}
        role="img"
        aria-label={`Month In A Nutshell ${editionLabel} poster artwork`}
      >
        <defs>
          {walnutDef}
          <pattern id={`oct-dots-${uid}`} width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="2.2" fill="#F29427" fillOpacity="0.45" />
          </pattern>
          <linearGradient id={`oct-bg-${uid}`} x1="0" y1="0" x2="800" y2="450" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FBB84E" />
            <stop offset="100%" stopColor="#F69E33" />
          </linearGradient>
        </defs>

        <rect width="800" height="450" fill={`url(#oct-bg-${uid})`} />
        <g fill="#FFD07B" fillOpacity="0.48">
          <polygon points="400,225 40,0 160,0" />
          <polygon points="400,225 270,0 385,0" />
          <polygon points="400,225 510,0 640,0" />
          <polygon points="400,225 740,0 800,70" />
          <polygon points="400,225 800,195 800,310" />
          <polygon points="400,225 720,450 580,450" />
          <polygon points="400,225 415,450 285,450" />
          <polygon points="400,225 140,450 20,450" />
          <polygon points="400,225 0,310 0,185" />
        </g>
        <rect width="800" height="450" fill={`url(#oct-dots-${uid})`} />

        {/* Tilted chartreuse card */}
        <g transform="rotate(2.2 400 225)">
          <rect x="64" y="54" width="672" height="342" rx="4" fill="#DEE978" />
          <text
            x="126"
            y="206"
            fill="#473E1C"
            className="font-display text-[64px] font-extrabold tracking-[-0.03em]"
          >
            OUR MONTH
          </text>
          <text
            x="232"
            y="286"
            fill="#473E1C"
            className="font-display text-[62px] font-extrabold tracking-[-0.03em]"
          >
            IN A NUTSHELL
          </text>
        </g>

        {/* Pink edition tape */}
        <g transform="rotate(-7 596 202)">
          <rect x="498" y="182" width="198" height="38" rx="2" fill="#EB82BD" />
          <text
            x="597"
            y="206.5"
            textAnchor="middle"
            fill="#FFFFFF"
            className="font-serif text-[15px] font-semibold italic"
          >
            {editionLabel}
          </text>
        </g>

        <WalnutGraphic gradId={walnutId} x={108} y={208} scale={0.95} rotate={-8} />

        {/* Violet sparkles */}
        <path
          d="M84 96 L92 124 L118 106 L100 132 L128 140 L100 148 L118 174 L92 156 L84 184 L76 156 L50 174 L68 148 L40 140 L68 132 L50 106 L76 124 Z"
          fill="#5B4DF0"
        />
        <path
          d="M694 316 L699 334 L715 322 L704 338 L722 343 L704 348 L715 364 L699 352 L694 370 L689 352 L673 364 L684 348 L666 343 L684 338 L673 322 L689 334 Z"
          fill="#5B4DF0"
        />
      </svg>
    );
  }

  if (theme === "september") {
    return (
      <svg
        viewBox="0 0 800 450"
        fill="none"
        className={className}
        role="img"
        aria-label={`Month In A Nutshell ${editionLabel} poster artwork`}
      >
        <defs>{walnutDef}</defs>

        {/* Deep royal navy postage stamp backdrop */}
        <rect width="800" height="450" fill="#0E2C8A" />

        {/* Crimson postage stamp card with perforated edges */}
        <rect x="92" y="42" width="616" height="366" rx="6" fill="#D9272E" />
        {/* Stamp perforation notches top & bottom */}
        {Array.from({ length: 15 }).map((_, i) => {
          const cx = 112 + i * 41;
          return (
            <React.Fragment key={i}>
              <circle cx={cx} cy="42" r="9" fill="#0E2C8A" />
              <circle cx={cx} cy="408" r="9" fill="#0E2C8A" />
            </React.Fragment>
          );
        })}
        {/* Stamp perforation notches left & right */}
        {Array.from({ length: 8 }).map((_, i) => {
          const cy = 74 + i * 43;
          return (
            <React.Fragment key={i}>
              <circle cx="92" cy={cy} r="9" fill="#0E2C8A" />
              <circle cx="708" cy={cy} r="9" fill="#0E2C8A" />
            </React.Fragment>
          );
        })}

        <text
          x="148"
          y="150"
          fill="#FFF4E6"
          className="font-display text-[56px] font-extrabold tracking-[-0.03em]"
        >
          OUR
        </text>
        <text
          x="148"
          y="214"
          fill="#FFF4E6"
          className="font-display text-[56px] font-extrabold tracking-[-0.03em]"
        >
          MONTH IN A
        </text>

        {/* Navy highlight strip behind "nutshell" */}
        <rect x="196" y="232" width="286" height="72" rx="4" fill="#1738A5" />
        <text
          x="339"
          y="286"
          textAnchor="middle"
          fill="#FFFFFF"
          className="font-serif text-[62px] font-bold italic"
        >
          nutshell
        </text>

        {/* Warm gold ribbon sticker */}
        <g transform="rotate(-5 376 346)">
          <rect x="278" y="328" width="204" height="36" rx="2" fill="#F8D290" />
          <text
            x="380"
            y="352"
            textAnchor="middle"
            fill="#8F1D21"
            className="font-serif text-[16px] font-bold italic"
          >
            {editionLabel}
          </text>
        </g>

        {/* Walnut bottom-right */}
        <WalnutGraphic gradId={walnutId} x={476} y={208} scale={1.42} rotate={4} />
      </svg>
    );
  }

  if (theme === "august") {
    return (
      <svg
        viewBox="0 0 800 450"
        fill="none"
        className={className}
        role="img"
        aria-label={`Month In A Nutshell ${editionLabel} poster artwork`}
      >
        <defs>
          {walnutDef}
          <pattern id={`aug-pattern-${uid}`} width="80" height="80" patternUnits="userSpaceOnUse">
            <circle cx="40" cy="40" r="30" fill="#F472B6" fillOpacity="0.22" />
            <circle cx="0" cy="0" r="22" fill="#F9A8D4" fillOpacity="0.25" />
          </pattern>
        </defs>

        {/* Pastel pink floral canvas */}
        <rect width="800" height="450" fill="#F6A2D5" />
        <rect width="800" height="450" fill={`url(#aug-pattern-${uid})`} />

        {/* Emerald green rounded poster board */}
        <rect x="52" y="52" width="696" height="346" rx="18" fill="#1FA358" stroke="#6EE7B7" strokeWidth="5" />

        <text
          x="96"
          y="214"
          fill="#FFFFFF"
          className="font-serif text-[68px] font-semibold italic"
        >
          Our
        </text>
        <text
          x="236"
          y="214"
          fill="#FFFFFF"
          className="font-display text-[66px] font-extrabold tracking-[-0.03em]"
        >
          MONTH
        </text>
        <text
          x="232"
          y="296"
          fill="#FFFFFF"
          className="font-display text-[64px] font-extrabold tracking-[-0.03em]"
        >
          IN A NUTSHELL
        </text>

        {/* Pink tilted August Edition ribbon */}
        <g transform="rotate(-7 586 206)">
          <rect x="492" y="188" width="194" height="36" rx="2" fill="#F48CC7" />
          <text
            x="589"
            y="211"
            textAnchor="middle"
            fill="#14532D"
            className="font-serif text-[16px] font-bold italic"
          >
            {editionLabel}
          </text>
        </g>

        <WalnutGraphic gradId={walnutId} x={108} y={208} scale={0.96} rotate={-6} />
      </svg>
    );
  }

  if (theme === "july") {
    return (
      <svg
        viewBox="0 0 800 450"
        fill="none"
        className={className}
        role="img"
        aria-label={`Month In A Nutshell ${editionLabel} poster artwork`}
      >
        <defs>
          {walnutDef}
          <linearGradient id={`jul-bg-${uid}`} x1="0" y1="0" x2="0" y2="450" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E52A8" />
            <stop offset="52%" stopColor="#F5A3D3" />
            <stop offset="100%" stopColor="#F8FAFC" />
          </linearGradient>
        </defs>

        <rect width="800" height="450" fill={`url(#jul-bg-${uid})`} />

        {/* Faint calendar numerals at bottom */}
        <g fill="#94A3B8" fillOpacity="0.35" className="font-display text-[18px] font-semibold">
          <text x="120" y="388">09</text>
          <text x="210" y="388">10</text>
          <text x="300" y="388">11</text>
          <text x="390" y="388">12</text>
          <text x="480" y="388">13</text>
          <text x="570" y="388">14</text>
          <text x="660" y="388">15</text>
          <text x="160" y="424">17</text>
          <text x="250" y="424">18</text>
          <text x="340" y="424">19</text>
          <text x="430" y="424">20</text>
          <text x="520" y="424">21</text>
          <text x="610" y="424">22</text>
        </g>

        {/* Cream rounded editorial card */}
        <rect x="52" y="84" width="696" height="252" rx="16" fill="#FDF9B8" stroke="#E2E8F0" strokeWidth="2" />

        {/* OUR + cobalt MONTH block + July Edition */}
        <text
          x="104"
          y="188"
          fill="#E15EA8"
          stroke="#1E3A8A"
          strokeWidth="2"
          className="font-display text-[58px] font-extrabold tracking-[-0.03em]"
        >
          OUR
        </text>
        <g transform="rotate(-2.5 384 166)">
          <rect x="248" y="128" width="268" height="72" rx="4" fill="#1C469E" />
          <text
            x="382"
            y="184"
            textAnchor="middle"
            fill="#FFFFFF"
            className="font-display text-[56px] font-extrabold tracking-[-0.03em]"
          >
            MONTH
          </text>
        </g>

        <text
          x="546"
          y="182"
          fill="#1E3A8A"
          className="font-serif text-[26px] font-semibold italic"
        >
          {editionLabel}
        </text>

        <text
          x="248"
          y="286"
          fill="#E15EA8"
          stroke="#1E3A8A"
          strokeWidth="1.8"
          className="font-display text-[58px] font-extrabold tracking-[-0.03em]"
        >
          IN A NUTSHELL
        </text>

        <WalnutGraphic gradId={walnutId} x={118} y={196} scale={0.96} rotate={-4} />
      </svg>
    );
  }

  /* June Edition: Sky-blue upper + coral diagonal calendar lower */
  return (
    <svg
      viewBox="0 0 800 450"
      fill="none"
      className={className}
      role="img"
      aria-label={`Month In A Nutshell ${editionLabel} poster artwork`}
    >
      <defs>{walnutDef}</defs>

      <rect width="800" height="450" fill="#7AD3F6" />
      <polygon points="0,378 800,264 800,450 0,450" fill="#E8573F" />

      {/* Subtle calendar grid lines inside diagonal coral band */}
      <g stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.5">
        <line x1="180" y1="352" x2="210" y2="450" />
        <line x1="340" y1="330" x2="370" y2="450" />
        <line x1="500" y1="306" x2="530" y2="450" />
        <line x1="660" y1="284" x2="690" y2="450" />
      </g>

      <text
        x="72"
        y="176"
        fill="#111111"
        className="font-display text-[60px] font-extrabold tracking-[-0.03em]"
      >
        OUR
      </text>

      <g transform="rotate(-2 368 154)">
        <rect x="228" y="114" width="276" height="72" rx="3" fill="#E8573F" />
        <text
          x="366"
          y="170"
          textAnchor="middle"
          fill="#111111"
          className="font-display text-[58px] font-extrabold tracking-[-0.03em]"
        >
          MONTH
        </text>
      </g>

      <text
        x="534"
        y="170"
        fill="#111111"
        className="font-serif text-[28px] font-semibold italic"
      >
        {editionLabel}
      </text>

      <text
        x="228"
        y="260"
        fill="#111111"
        className="font-display text-[62px] font-extrabold tracking-[-0.03em]"
      >
        IN A NUTSHELL
      </text>

      <WalnutGraphic gradId={walnutId} x={106} y={178} scale={0.94} rotate={-6} />
    </svg>
  );
}
