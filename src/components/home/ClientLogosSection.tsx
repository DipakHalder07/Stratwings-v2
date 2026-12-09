"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ClientLogoItem } from "@/types/home";
import { SectionHeading } from "@/components/shared/SectionHeading";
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
  "grand-casa": "h-[50px] w-[80px] lg:h-[58px] lg:w-[92px]",
  anuraaga: "h-[32px] w-[124px] lg:h-[38px] lg:w-[152px]",
  trinity: "h-[50px] w-[78px] lg:h-[58px] lg:w-[90px]",
  summit: "h-[38px] w-[104px] lg:h-[44px] lg:w-[122px]",
  istana: "h-[46px] w-[46px] lg:h-[52px] lg:w-[52px]",
  vedas: "h-[34px] w-[132px] lg:h-[42px] lg:w-[162px]",
  zoctor: "h-[30px] w-[120px] lg:h-[36px] lg:w-[146px]",
  engineerdekho: "h-[24px] w-[144px] lg:h-[30px] lg:w-[178px]",
  wikilifepedia: "h-[36px] w-[122px] lg:h-[44px] lg:w-[150px]",
  alphabots: "h-[23px] w-[134px] lg:h-[28px] lg:w-[164px]",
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
      aria-label="Brands we partner with"
      className="relative z-[1] bg-white pt-16 pb-0 md:pt-24 md:pb-0"
    >
      <div className="container-editorial">
        <SectionHeading
          title="Brands we partner with"
          description="Hospitality, couture, entertainment, and digital-first brands across India."
          tone="light"
          action={
            <Link
              href="/work"
              className="inline-flex items-center gap-2 border-b border-ink/50 pb-1 font-display text-sm font-medium text-ink hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              <span>Explore our work</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          }
          className="mb-10"
        />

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
                    className="group relative flex h-[88px] w-full items-center justify-center bg-white px-4 hover:bg-[#F7F8FA] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink sm:h-[96px] md:px-3 lg:h-[112px] lg:px-6"
                  >
                    {logoImage}
                  </Link>
                ) : (
                  <div className="group flex h-[88px] w-full items-center justify-center bg-white px-4 sm:h-[96px] md:px-3 lg:h-[112px] lg:px-6">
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
