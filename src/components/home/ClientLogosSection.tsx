"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import type { ClientLogoItem } from "@/types/home";
import { getGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface ClientLogosSectionProps {
  logos: ClientLogoItem[];
}

const TONE_CLASSES: Record<ClientLogoItem["logoTone"], string> = {
  "light-png": "object-contain brightness-0 opacity-88",
  "gold-png": "object-contain brightness-0 opacity-88",
  "white-png": "object-contain brightness-0 opacity-88",
  "paper-jpg":
    "object-contain mix-blend-multiply grayscale contrast-150 opacity-90",
  "dark-badge": "object-contain grayscale opacity-90 rounded-[10px]",
};

const OPTICAL_BOX_CLASSES: Record<string, string> = {
  tanishq: "h-[42px] w-[72px] lg:h-[54px] lg:w-[88px]",
  "grand-casa": "h-[46px] w-[78px] lg:h-[60px] lg:w-[94px]",
  specsbunker: "h-[40px] w-[92px] lg:h-[52px] lg:w-[112px]",
  anuraaga: "h-[30px] w-[118px] lg:h-[38px] lg:w-[150px]",
  nouri: "h-[34px] w-[104px] lg:h-[42px] lg:w-[128px]",
  summit: "h-[38px] w-[104px] lg:h-[48px] lg:w-[128px]",
  "shree-shyam-sweets": "h-[38px] w-[128px] lg:h-[50px] lg:w-[158px]",
  "gokul-fresh": "h-[48px] w-[50px] lg:h-[60px] lg:w-[62px]",
  "cosmos-preschool": "h-[42px] w-[108px] lg:h-[54px] lg:w-[132px]",
  "hirs-siliguri": "h-[38px] w-[106px] lg:h-[48px] lg:w-[128px]",
  "hashtag-siliguri": "h-[48px] w-[52px] lg:h-[60px] lg:w-[64px]",
  trinity: "h-[48px] w-[76px] lg:h-[60px] lg:w-[92px]",
  istana: "h-[42px] w-[42px] lg:h-[54px] lg:w-[54px]",
  "nidhi-tea": "h-[40px] w-[88px] lg:h-[52px] lg:w-[106px]",
  "cp-real-estate": "h-[42px] w-[92px] lg:h-[54px] lg:w-[114px]",
  sunburn: "h-[30px] w-[132px] lg:h-[36px] lg:w-[158px]",
  "relay-automation": "h-[38px] w-[62px] lg:h-[48px] lg:w-[74px]",
  "sbm-gold": "h-[20px] w-[136px] lg:h-[26px] lg:w-[170px]",
  "tea-cartel": "h-[46px] w-[54px] lg:h-[58px] lg:w-[66px]",
  "bagan-bari": "h-[54px] w-[58px] lg:h-[66px] lg:w-[70px]",
  designwale: "h-[48px] w-[58px] lg:h-[58px] lg:w-[70px]",
  nexis: "h-[26px] w-[108px] lg:h-[32px] lg:w-[130px]",
  vedas: "h-[32px] w-[124px] lg:h-[40px] lg:w-[154px]",
  zoctor: "h-[28px] w-[112px] lg:h-[34px] lg:w-[140px]",
  engineerdekho: "h-[22px] w-[136px] lg:h-[28px] lg:w-[170px]",
  alphabots: "h-[22px] w-[128px] lg:h-[26px] lg:w-[158px]",
};

function LogoFace({ logo }: { logo: ClientLogoItem }) {
  const boxSize =
    OPTICAL_BOX_CLASSES[logo.id] ??
    "h-[36px] w-[130px] lg:h-[44px] lg:w-[154px]";

  const img = (
    <div className={cn("relative max-w-full shrink-0", boxSize)}>
      <Image
        src={logo.logoSrc}
        alt={logo.name}
        fill
        loading="eager"
        sizes="(max-width: 767px) 40vw, 18vw"
        className={cn(TONE_CLASSES[logo.logoTone])}
      />
    </div>
  );

  if (logo.slug) {
    return (
      <Link
        href={`/work/${logo.slug}`}
        aria-label={`${logo.name}: view case study`}
        className="flex h-full w-full items-center justify-center px-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
      >
        {img}
      </Link>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center px-2">
      {img}
    </div>
  );
}

/**
 * Compact 3D flip logo tile cycling autonomously through a sequence of brand logos.
 * Displays all partner brands in a low-height 2-row desktop / 4-row mobile footprint.
 */
function FlipLogoTile({
  sequence,
  flipDelayMs,
  flipIntervalMs,
}: {
  sequence: ClientLogoItem[];
  flipDelayMs: number;
  flipIntervalMs: number;
}) {
  const [flipStep, setFlipStep] = React.useState(0);
  const [frontIdx, setFrontIdx] = React.useState(0);
  const [backIdx, setBackIdx] = React.useState(sequence.length > 1 ? 1 : 0);

  React.useEffect(() => {
    if (sequence.length < 2) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    let step = 0;
    let swapTimer: ReturnType<typeof setTimeout> | null = null;
    let intervalId: ReturnType<typeof setInterval> | null = null;

    const triggerFlip = () => {
      if (document.hidden) return;
      step += 1;
      const currentStep = step;
      setFlipStep(currentStep);

      swapTimer = setTimeout(() => {
        const upcomingIdx = (currentStep + 1) % sequence.length;
        if (currentStep % 2 === 1) {
          setFrontIdx(upcomingIdx);
        } else {
          setBackIdx(upcomingIdx);
        }
      }, 760);
    };

    const startTimeout = setTimeout(() => {
      triggerFlip();
      intervalId = setInterval(triggerFlip, flipIntervalMs);
    }, flipDelayMs);

    return () => {
      clearTimeout(startTimeout);
      if (intervalId) clearInterval(intervalId);
      if (swapTimer) clearTimeout(swapTimer);
    };
  }, [sequence.length, flipDelayMs, flipIntervalMs]);

  const frontLogo = sequence[frontIdx] ?? sequence[0];
  const backLogo = sequence[backIdx] ?? sequence[0];
  const isBackVisible = flipStep % 2 === 1;

  return (
    <div
      data-brand-logo-tile
      className="h-[76px] w-full [perspective:800px] sm:h-[84px] md:h-[92px] lg:h-[104px]"
    >
      <div
        className="relative h-full w-full [transform-style:preserve-3d] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{ transform: `rotateX(${flipStep * 180}deg)` }}
      >
        <div
          aria-hidden={isBackVisible}
          className={cn(
            "absolute inset-0 flex items-center justify-center bg-white [backface-visibility:hidden]",
            isBackVisible && "pointer-events-none"
          )}
        >
          <LogoFace logo={frontLogo} />
        </div>

        <div
          aria-hidden={!isBackVisible}
          className={cn(
            "absolute inset-0 flex items-center justify-center bg-white [backface-visibility:hidden] [transform:rotateX(180deg)]",
            !isBackVisible && "pointer-events-none"
          )}
        >
          <LogoFace logo={backLogo} />
        </div>
      </div>
    </div>
  );
}

export function ClientLogosSection({ logos }: ClientLogosSectionProps) {
  const sectionRef = React.useRef<HTMLElement>(null);

  // Distribute all logos evenly across 10 compact slots (5x2 on desktop, 2x4 on mobile)
  const slots = React.useMemo(() => {
    const slotCount = Math.min(10, Math.max(1, logos.length));
    const grouped: ClientLogoItem[][] = Array.from(
      { length: slotCount },
      () => []
    );
    logos.forEach((logo, idx) => {
      grouped[idx % slotCount].push(logo);
    });
    return grouped;
  }, [logos]);

  React.useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-brand-logo-tile]", {
          y: 12,
          opacity: 0,
          duration: 0.45,
          stagger: 0.03,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 88%",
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
      className="relative z-[1] bg-white py-10 sm:py-12 lg:py-14"
    >
      <div className="container-editorial">
        <ul
          role="list"
          className="grid grid-cols-2 gap-x-6 gap-y-3 sm:gap-x-8 sm:gap-y-4 md:grid-cols-5 lg:gap-x-10 lg:gap-y-5"
        >
          {slots.map((sequence, idx) => (
            <li
              key={sequence[0]?.id ?? idx}
              className={cn(
                "flex items-center justify-center",
                idx >= 8 && "hidden md:flex"
              )}
            >
              <FlipLogoTile
                sequence={sequence}
                flipDelayMs={1100 + idx * 380}
                flipIntervalMs={3800 + (idx % 4) * 550}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
