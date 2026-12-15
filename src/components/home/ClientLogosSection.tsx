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
  "light-png": "object-contain brightness-0 opacity-88 hover:opacity-100",
  "gold-png": "object-contain brightness-0 opacity-88 hover:opacity-100",
  "white-png": "object-contain brightness-0 opacity-88 hover:opacity-100",
  "paper-jpg":
    "object-contain mix-blend-multiply grayscale contrast-150 opacity-90 hover:opacity-100",
  "dark-badge":
    "object-contain grayscale opacity-90 rounded-[10px] hover:opacity-100",
};

const OPTICAL_BOX_CLASSES: Record<string, string> = {
  tanishq: "h-[46px] w-[76px] lg:h-[58px] lg:w-[92px]",
  "grand-casa": "h-[52px] w-[82px] lg:h-[64px] lg:w-[98px]",
  specsbunker: "h-[44px] w-[96px] lg:h-[54px] lg:w-[116px]",
  anuraaga: "h-[32px] w-[124px] lg:h-[40px] lg:w-[154px]",
  nouri: "h-[36px] w-[108px] lg:h-[44px] lg:w-[132px]",
  summit: "h-[40px] w-[108px] lg:h-[50px] lg:w-[132px]",
  "shree-shyam-sweets": "h-[42px] w-[134px] lg:h-[52px] lg:w-[164px]",
  "gokul-fresh": "h-[52px] w-[54px] lg:h-[64px] lg:w-[66px]",
  "cosmos-preschool": "h-[46px] w-[112px] lg:h-[56px] lg:w-[136px]",
  "hirs-siliguri": "h-[42px] w-[110px] lg:h-[50px] lg:w-[132px]",
  "hashtag-siliguri": "h-[52px] w-[56px] lg:h-[64px] lg:w-[68px]",
  trinity: "h-[52px] w-[80px] lg:h-[64px] lg:w-[96px]",
  istana: "h-[46px] w-[46px] lg:h-[56px] lg:w-[56px]",
  "nidhi-tea": "h-[44px] w-[92px] lg:h-[54px] lg:w-[110px]",
  "cp-real-estate": "h-[46px] w-[96px] lg:h-[58px] lg:w-[118px]",
  sunburn: "h-[32px] w-[138px] lg:h-[38px] lg:w-[164px]",
  "relay-automation": "h-[42px] w-[66px] lg:h-[50px] lg:w-[78px]",
  "sbm-gold": "h-[22px] w-[144px] lg:h-[26px] lg:w-[174px]",
  "tea-cartel": "h-[50px] w-[58px] lg:h-[62px] lg:w-[70px]",
  "bagan-bari": "h-[58px] w-[62px] lg:h-[70px] lg:w-[74px]",
  designwale: "h-[52px] w-[62px] lg:h-[62px] lg:w-[74px]",
  nexis: "h-[28px] w-[112px] lg:h-[34px] lg:w-[134px]",
  vedas: "h-[34px] w-[130px] lg:h-[42px] lg:w-[160px]",
  zoctor: "h-[30px] w-[118px] lg:h-[36px] lg:w-[146px]",
  engineerdekho: "h-[24px] w-[142px] lg:h-[30px] lg:w-[176px]",
  alphabots: "h-[23px] w-[132px] lg:h-[28px] lg:w-[162px]",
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
          stagger: 0.02,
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
      className="relative z-[1] bg-white pt-14 pb-2 sm:pt-16 sm:pb-4 lg:pt-20 lg:pb-4"
    >
      <div className="container-editorial">
        <ul
          role="list"
          className="grid grid-cols-2 gap-x-6 gap-y-4 sm:gap-x-8 sm:gap-y-5 md:grid-cols-5 lg:gap-x-10 lg:gap-y-6"
        >
          {logos.map((logo) => {
            const boxSize =
              OPTICAL_BOX_CLASSES[logo.id] ??
              "h-[38px] w-[136px] lg:h-[44px] lg:w-[158px]";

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
                  sizes="(max-width: 767px) 42vw, 18vw"
                  className={cn(TONE_CLASSES[logo.logoTone])}
                />
              </div>
            );

            return (
              <li key={logo.id} className="flex items-center justify-center">
                {logo.slug ? (
                  <Link
                    href={`/work/${logo.slug}`}
                    aria-label={`${logo.name}: view case study`}
                    className="flex h-[82px] w-full items-center justify-center px-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink sm:h-[92px] md:h-[96px] lg:h-[112px]"
                  >
                    {logoImage}
                  </Link>
                ) : (
                  <div className="flex h-[82px] w-full items-center justify-center px-2 sm:h-[92px] md:h-[96px] lg:h-[112px]">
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
