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
  "light-png": "object-contain brightness-0 opacity-75 group-hover:opacity-100",
  "gold-png": "object-contain brightness-0 opacity-75 group-hover:opacity-100",
  "white-png": "object-contain brightness-0 opacity-75 group-hover:opacity-100",
  "paper-jpg":
    "object-contain mix-blend-multiply grayscale contrast-150 opacity-80 group-hover:opacity-100",
  "dark-badge":
    "object-contain grayscale opacity-85 rounded-[8px] group-hover:opacity-100",
};

const OPTICAL_BOX_CLASSES: Record<string, string> = {
  "grand-casa": "h-[48px] w-[78px] lg:h-[56px] lg:w-[90px]",
  anuraaga: "h-[30px] w-[120px] lg:h-[36px] lg:w-[148px]",
  trinity: "h-[48px] w-[76px] lg:h-[56px] lg:w-[88px]",
  summit: "h-[36px] w-[100px] lg:h-[42px] lg:w-[118px]",
  istana: "h-[44px] w-[44px] lg:h-[50px] lg:w-[50px]",
  vedas: "h-[32px] w-[126px] lg:h-[40px] lg:w-[156px]",
  zoctor: "h-[28px] w-[114px] lg:h-[34px] lg:w-[142px]",
  engineerdekho: "h-[23px] w-[138px] lg:h-[28px] lg:w-[172px]",
  wikilifepedia: "h-[34px] w-[118px] lg:h-[42px] lg:w-[146px]",
  alphabots: "h-[22px] w-[130px] lg:h-[26px] lg:w-[158px]",
};

export function ClientLogosSection({ logos }: ClientLogosSectionProps) {
  const sectionRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-brand-logo-tile]", {
          y: 12,
          opacity: 0,
          duration: 0.45,
          stagger: 0.025,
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
      className="relative z-[1] bg-white pt-10 pb-0 sm:pt-12 md:pt-14 md:pb-0"
    >
      <div className="container-editorial">
        <ul
          role="list"
          className="grid grid-cols-2 gap-px bg-[#EBEBF0] md:grid-cols-5"
        >
          {logos.map((logo) => {
            const boxSize =
              OPTICAL_BOX_CLASSES[logo.id] ??
              "h-[34px] w-[124px] lg:h-[40px] lg:w-[144px]";

            const logoImage = (
              <div
                data-brand-logo-tile
                className={cn("relative max-w-full shrink-0", boxSize)}
              >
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

            return (
              <li key={logo.id} className="bg-white">
                {logo.slug ? (
                  <Link
                    href={`/work/${logo.slug}`}
                    aria-label={`${logo.name}: view case study`}
                    className="group relative flex h-[80px] w-full items-center justify-center bg-white px-4 hover:bg-[#F7F8FA] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink sm:h-[88px] md:h-[92px] md:px-3 lg:h-[100px] lg:px-6"
                  >
                    {logoImage}
                  </Link>
                ) : (
                  <div className="group flex h-[80px] w-full items-center justify-center bg-white px-4 sm:h-[88px] md:h-[92px] md:px-3 lg:h-[100px] lg:px-6">
                    {logoImage}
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
