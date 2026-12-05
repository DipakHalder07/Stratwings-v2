"use client";

import * as React from "react";
import Link from "next/link";
import type { ClientLogoItem } from "@/types/home";
import { getGsap } from "@/lib/gsap";

interface ClientLogosSectionProps {
  logos: ClientLogoItem[];
}

/**
 * Monochrome SVG lockups modeled on Schbang's gray-toned brand grid:
 * crisp silhouettes, crests, solid discs, shields, and geometric wordmarks.
 */
function BrandMarkSvg({ item }: { item: ClientLogoItem }) {
  switch (item.id) {
    case "grand-casa":
      return (
        <svg viewBox="0 0 180 72" fill="none" className="h-full w-full" aria-hidden="true">
          <path
            d="M78 16 C78 9 102 9 102 16"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="90" cy="8" r="1.8" fill="currentColor" />
          <text
            x="90"
            y="38"
            textAnchor="middle"
            fill="currentColor"
            className="font-serif text-[19px] font-bold tracking-[0.14em]"
          >
            GRAND CASA
          </text>
          <line x1="56" y1="45" x2="124" y2="45" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1" />
          <text
            x="90"
            y="57"
            textAnchor="middle"
            fill="currentColor"
            fillOpacity="0.72"
            className="font-sans text-[8px] font-semibold tracking-[0.3em]"
          >
            LUXURY HOTEL
          </text>
        </svg>
      );

    case "anuraaga":
      return (
        <svg viewBox="0 0 180 72" fill="none" className="h-full w-full" aria-hidden="true">
          <path
            d="M90 8 C84 14 84 20 90 22 C96 20 96 14 90 8 Z"
            fill="currentColor"
            fillOpacity="0.85"
          />
          <text
            x="90"
            y="43"
            textAnchor="middle"
            fill="currentColor"
            className="font-serif text-[25px] font-semibold italic tracking-[-0.02em]"
          >
            Anuraaga
          </text>
          <text
            x="90"
            y="58"
            textAnchor="middle"
            fill="currentColor"
            fillOpacity="0.65"
            className="font-sans text-[8px] font-medium tracking-[0.26em]"
          >
            BRIDAL COUTURE
          </text>
        </svg>
      );

    case "raag":
      return (
        <svg viewBox="0 0 180 72" fill="none" className="h-full w-full" aria-hidden="true">
          <path
            d="M44 17 L136 17 L128 53 L52 53 Z"
            fill="currentColor"
          />
          <text
            x="90"
            y="42"
            textAnchor="middle"
            fill="#FFFFFF"
            className="font-display text-[22px] font-extrabold tracking-[0.22em]"
          >
            RAAG
          </text>
          <path
            d="M66 57 L90 62 L114 57"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      );

    case "kolkata-odyssey":
      return (
        <svg viewBox="0 0 180 72" fill="none" className="h-full w-full" aria-hidden="true">
          <text
            x="90"
            y="30"
            textAnchor="middle"
            fill="currentColor"
            className="font-display text-[17px] font-extrabold tracking-[0.22em]"
          >
            KOLKATA
          </text>
          <line x1="34" y1="36" x2="146" y2="36" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
          <text
            x="90"
            y="51"
            textAnchor="middle"
            fill="currentColor"
            fillOpacity="0.82"
            className="font-mono text-[12px] font-bold tracking-[0.28em]"
          >
            ODYSSEY
          </text>
        </svg>
      );

    case "banyan-bistro":
      return (
        <svg viewBox="0 0 180 72" fill="none" className="h-full w-full" aria-hidden="true">
          <path
            d="M45 48 C65 24 115 24 135 48"
            stroke="currentColor"
            strokeOpacity="0.28"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="90" cy="18" r="5" fill="currentColor" fillOpacity="0.35" />
          <text
            x="90"
            y="45"
            textAnchor="middle"
            fill="currentColor"
            className="font-serif text-[21px] font-semibold tracking-[-0.01em]"
          >
            Banyan Bistro
          </text>
        </svg>
      );

    case "trinity":
      return (
        <svg viewBox="0 0 180 72" fill="none" className="h-full w-full" aria-hidden="true">
          <circle cx="90" cy="14" r="2.2" fill="currentColor" />
          <circle cx="83" cy="18" r="1.8" fill="currentColor" fillOpacity="0.65" />
          <circle cx="97" cy="18" r="1.8" fill="currentColor" fillOpacity="0.65" />
          <text
            x="90"
            y="40"
            textAnchor="middle"
            fill="currentColor"
            className="font-serif text-[22px] font-bold tracking-[0.18em]"
          >
            TRINITY
          </text>
          <text
            x="90"
            y="54"
            textAnchor="middle"
            fill="currentColor"
            fillOpacity="0.65"
            className="font-sans text-[8px] font-semibold tracking-[0.24em]"
          >
            HOTEL &amp; BANQUET
          </text>
        </svg>
      );

    case "summit-enigma":
      return (
        <svg viewBox="0 0 180 72" fill="none" className="h-full w-full" aria-hidden="true">
          <path
            d="M54 27 L76 11 L90 21 L106 9 L126 27"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="90"
            y="47"
            textAnchor="middle"
            fill="currentColor"
            className="font-display text-[15px] font-extrabold tracking-[0.18em]"
          >
            SUMMIT ENIGMA
          </text>
        </svg>
      );

    case "chalsa-resort":
      return (
        <svg viewBox="0 0 180 72" fill="none" className="h-full w-full" aria-hidden="true">
          <circle cx="90" cy="36" r="30" fill="currentColor" fillOpacity="0.78" />
          <text
            x="90"
            y="39.5"
            textAnchor="middle"
            fill="#FFFFFF"
            className="font-display text-[9.5px] font-bold tracking-[0.16em]"
          >
            CHALSA
          </text>
        </svg>
      );

    case "sagar-group":
      return (
        <svg viewBox="0 0 180 72" fill="none" className="h-full w-full" aria-hidden="true">
          <rect x="26" y="19" width="32" height="32" rx="4" fill="currentColor" fillOpacity="0.22" />
          <path d="M34 39 L42 27 L50 39" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <text
            x="66"
            y="36"
            fill="currentColor"
            className="font-display text-[16px] font-extrabold tracking-[0.06em]"
          >
            SAGAR
          </text>
          <text
            x="66"
            y="50"
            fill="currentColor"
            fillOpacity="0.65"
            className="font-sans text-[10px] font-semibold tracking-[0.22em]"
          >
            HOSPITALITY
          </text>
        </svg>
      );

    case "zoctor":
      return (
        <svg viewBox="0 0 180 72" fill="none" className="h-full w-full" aria-hidden="true">
          <rect x="28" y="21" width="28" height="28" rx="6" stroke="currentColor" strokeWidth="2.6" />
          <path d="M42 29 V41 M36 35 H48" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          <text
            x="66"
            y="43"
            fill="currentColor"
            className="font-display text-[21px] font-extrabold tracking-[0.08em]"
          >
            ZOCTOR
          </text>
        </svg>
      );

    case "engineerdekho":
      return (
        <svg viewBox="0 0 180 72" fill="none" className="h-full w-full" aria-hidden="true">
          <text
            x="90"
            y="42"
            textAnchor="middle"
            fill="currentColor"
            className="font-display text-[19px] font-bold tracking-[-0.03em]"
          >
            EngineerDekho
          </text>
          <rect x="52" y="48" width="76" height="2" fill="currentColor" fillOpacity="0.45" />
        </svg>
      );

    case "vedas":
      return (
        <svg viewBox="0 0 180 72" fill="none" className="h-full w-full" aria-hidden="true">
          <text
            x="90"
            y="34"
            textAnchor="middle"
            fill="currentColor"
            className="font-serif text-[21px] font-bold tracking-[0.14em]"
          >
            VEDA&apos;S
          </text>
          <text
            x="90"
            y="50"
            textAnchor="middle"
            fill="currentColor"
            fillOpacity="0.68"
            className="font-sans text-[9px] font-semibold tracking-[0.34em]"
          >
            LIVE EVENTS
          </text>
        </svg>
      );

    case "wikilifepedia":
      return (
        <svg viewBox="0 0 180 72" fill="none" className="h-full w-full" aria-hidden="true">
          <circle cx="90" cy="14" r="3" fill="currentColor" />
          <text
            x="90"
            y="44"
            textAnchor="middle"
            fill="currentColor"
            className="font-display text-[20px] font-semibold tracking-[-0.02em]"
          >
            Wikilifepedia
          </text>
        </svg>
      );

    case "alphabots":
      return (
        <svg viewBox="0 0 180 72" fill="none" className="h-full w-full" aria-hidden="true">
          <circle cx="42" cy="36" r="16" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
          <circle cx="42" cy="36" r="6" fill="currentColor" fillOpacity="0.7" />
          <text
            x="66"
            y="42"
            fill="currentColor"
            className="font-mono text-[14px] font-bold tracking-[0.16em]"
          >
            ALPHABOTS
          </text>
        </svg>
      );

    case "grand-summit":
    default:
      return (
        <svg viewBox="0 0 180 72" fill="none" className="h-full w-full" aria-hidden="true">
          <circle cx="90" cy="36" r="27" fill="currentColor" />
          <text
            x="90"
            y="42"
            textAnchor="middle"
            fill="#FFFFFF"
            className="font-display text-[17px] font-extrabold tracking-[0.08em]"
          >
            GS
          </text>
        </svg>
      );
  }
}

export function ClientLogosSection({ logos }: ClientLogosSectionProps) {
  const sectionRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-brand-logo-tile]", {
          y: 16,
          opacity: 0,
          duration: 0.55,
          stagger: 0.03,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 84%",
            once: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Brands we work with"
      className="relative z-[1] bg-white py-[60px] min-[480px]:py-[100px]"
    >
      <div className="container-editorial">
        <ul role="list" className="flex flex-wrap">
          {logos.map((logo) => {
            const tileContent = (
              <div
                data-brand-logo-tile
                className="flex h-full w-full items-center justify-center text-[#52525B] hover:text-[#0E0E11]"
              >
                <BrandMarkSvg item={logo} />
                <span className="sr-only">{logo.name}</span>
              </div>
            );

            return (
              <li
                key={logo.id}
                className="relative flex w-1/2 items-center justify-center md:w-1/3 lg:w-1/4 xl:w-1/5"
              >
                <span aria-hidden="true" className="block w-full pt-[66.66%]" />
                {logo.slug ? (
                  <Link
                    href={`/work/${logo.slug}`}
                    aria-label={`${logo.name} — view case study`}
                    className="absolute flex h-[42%] w-[68%] max-h-[72px] max-w-[169px] items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                  >
                    {tileContent}
                  </Link>
                ) : (
                  <div className="absolute flex h-[42%] w-[68%] max-h-[72px] max-w-[169px] items-center justify-center">
                    {tileContent}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
