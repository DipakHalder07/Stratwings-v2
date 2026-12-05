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
  "light-png":
    "object-contain brightness-0 opacity-55 hover:opacity-95 scale-[1.12]",
  "gold-png":
    "object-contain brightness-0 opacity-60 hover:opacity-95",
  "white-png":
    "object-contain brightness-0 opacity-65 hover:opacity-95",
  "paper-jpg":
    "object-contain mix-blend-multiply grayscale contrast-150 opacity-75 hover:opacity-100 scale-[1.32]",
  "dark-badge":
    "object-contain grayscale opacity-80 rounded-lg hover:opacity-100",
};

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
          duration: 0.45,
          stagger: 0.025,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 86%",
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
            const tileBody = (
              <div
                data-brand-logo-tile
                className="relative h-full w-full flex items-center justify-center"
              >
                <Image
                  src={logo.logoSrc}
                  alt={logo.name}
                  fill
                  sizes="172px"
                  className={cn(TONE_CLASSES[logo.logoTone])}
                />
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
                    className="absolute flex h-[44%] w-[68%] max-h-[72px] max-w-[172px] items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                  >
                    {tileBody}
                  </Link>
                ) : (
                  <div className="absolute flex h-[44%] w-[68%] max-h-[72px] max-w-[172px] items-center justify-center">
                    {tileBody}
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
