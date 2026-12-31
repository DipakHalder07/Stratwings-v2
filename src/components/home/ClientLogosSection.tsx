import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ClientLogoItem } from "@/types/home";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { cn } from "@/lib/utils";

interface ClientLogosSectionProps {
  logos: ClientLogoItem[];
}

const WRAPPER_BLEND: Partial<Record<ClientLogoItem["logoTone"], string>> = {
  "paper-jpg": "mix-blend-multiply dark:mix-blend-screen",
  "dark-badge": "mix-blend-multiply dark:mix-blend-screen",
};

const TONE_CLASSES: Record<ClientLogoItem["logoTone"], string> = {
  "light-png": "brightness-0 opacity-90 dark:invert dark:opacity-90",
  "gold-png": "brightness-0 opacity-90 dark:invert dark:opacity-90",
  "white-png": "brightness-0 opacity-90 dark:invert dark:opacity-90",
  "paper-jpg": "grayscale contrast-150 opacity-90 dark:invert dark:contrast-[1.6] dark:opacity-90",
  // Turns the dark badge into dark artwork on light tiles, and light artwork on dark tiles
  "dark-badge": "grayscale invert contrast-[1.8] opacity-90 dark:invert-0 dark:contrast-[1.5] dark:opacity-90",
};

/** Balanced optical box per logo inside compact light-neutral sliding tiles. */
const LOGO_BOX: Record<string, string> = {
  tanishq: "h-[46px] w-[76px] lg:h-[58px] lg:w-[96px]",
  "grand-casa": "h-[50px] w-[82px] lg:h-[64px] lg:w-[104px]",
  specsbunker: "h-[38px] w-[80px] lg:h-[46px] lg:w-[100px]",
  nouri: "h-[28px] w-[84px] lg:h-[34px] lg:w-[104px]",
  summit: "h-[34px] w-[88px] lg:h-[42px] lg:w-[110px]",
  "shree-shyam-sweets": "h-[56px] w-[56px] lg:h-[70px] lg:w-[70px]",
  "gokul-fresh": "h-[52px] w-[56px] lg:h-[66px] lg:w-[68px]",
  "cosmos-preschool": "h-[40px] w-[90px] lg:h-[48px] lg:w-[112px]",
  "hirs-siliguri": "h-[38px] w-[92px] lg:h-[44px] lg:w-[116px]",
  "hashtag-siliguri": "h-[46px] w-[50px] lg:h-[58px] lg:w-[62px]",
  trinity: "h-[46px] w-[66px] lg:h-[56px] lg:w-[82px]",
  istana: "h-[56px] w-[56px] lg:h-[70px] lg:w-[70px]",
  "nidhi-tea": "h-[40px] w-[76px] lg:h-[48px] lg:w-[94px]",
  "cp-real-estate": "h-[40px] w-[80px] lg:h-[50px] lg:w-[100px]",
  sunburn: "h-[26px] w-[96px] lg:h-[32px] lg:w-[122px]",
  "relay-automation": "h-[36px] w-[56px] lg:h-[46px] lg:w-[68px]",
  "sbm-gold": "h-[22px] w-[108px] lg:h-[26px] lg:w-[138px]",
  "tea-cartel": "h-[46px] w-[50px] lg:h-[56px] lg:w-[62px]",
  "bagan-bari": "h-[50px] w-[52px] lg:h-[62px] lg:w-[64px]",
  designwale: "h-[44px] w-[52px] lg:h-[54px] lg:w-[64px]",
  nexis: "h-[24px] w-[84px] lg:h-[28px] lg:w-[102px]",
  vedas: "h-[26px] w-[94px] lg:h-[30px] lg:w-[108px]",
  zoctor: "h-[24px] w-[88px] lg:h-[28px] lg:w-[100px]",
  engineerdekho: "h-[20px] w-[100px] lg:h-[24px] lg:w-[118px]",
  alphabots: "h-[20px] w-[98px] lg:h-[24px] lg:w-[114px]",
  "ns-jewellers": "h-[56px] w-[46px] lg:h-[70px] lg:w-[56px]",
  "lod-siliguri": "h-[54px] w-[44px] lg:h-[66px] lg:w-[54px]",
  raag: "h-[48px] w-[46px] lg:h-[60px] lg:w-[56px]",
};

const CELL_CLASSES =
  "flex h-[84px] w-[144px] shrink-0 items-center justify-center bg-[#F4F4F2] dark:bg-[#111624] lg:h-[112px] lg:w-[208px]";

function LogoCell({ logo, isCopy }: { logo: ClientLogoItem; isCopy: boolean }) {
  return (
    <li className={CELL_CLASSES}>
      <span
        className={cn(
          "relative block",
          WRAPPER_BLEND[logo.logoTone],
          LOGO_BOX[logo.id] ?? "h-[28px] w-[91px] lg:h-[35px] lg:w-[112px]"
        )}
      >
        <Image
          src={logo.logoSrc}
          alt={isCopy ? "" : logo.name}
          fill
          loading="eager"
          fetchPriority="low"
          sizes="(min-width: 1024px) 160px, 120px"
          className={cn("object-contain", TONE_CLASSES[logo.logoTone])}
        />
      </span>
    </li>
  );
}

function LogoRow({ logos, reverse = false }: { logos: ClientLogoItem[]; reverse?: boolean }) {
  return (
    <div className="marquee-pause overflow-hidden motion-reduce:overflow-x-auto">
      <div
        className={cn(
          "flex w-max motion-reduce:animate-none",
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        )}
        style={{ "--marquee-duration": `${logos.length * 5}s` } as React.CSSProperties}
      >
        {[false, true].map((isCopy) => (
          <ul
            key={String(isCopy)}
            role="list"
            aria-hidden={isCopy || undefined}
            className={cn(
              "flex gap-3 pr-3 lg:gap-3.5 lg:pr-3.5",
              isCopy && "motion-reduce:hidden"
            )}
          >
            {logos.map((logo) => (
              <LogoCell key={logo.id} logo={logo} isCopy={isCopy} />
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** Two container-aligned rows of clean neutral logo cards gliding in opposite directions. */
export function ClientLogosSection({ logos }: ClientLogosSectionProps) {
  return (
    <section aria-label="Brands we work with" className="relative z-[1] bg-white pb-8 md:pb-12">
      <div className="container-editorial">
        <SectionHeading
          title="Brands that let us have fun."
          action={
            <Link
              href="/work?type=casestudy"
              className="inline-flex items-center gap-2 border-b border-black/45 pb-1 font-display text-sm font-medium text-ink hover:border-black"
            >
              <span>See Case Studies</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          }
          className="mb-7 md:mb-10"
        />

        <div data-gsap-children className="flex flex-col gap-3 lg:gap-3.5">
          <LogoRow logos={logos.filter((_, idx) => idx % 2 === 0)} />
          <LogoRow logos={logos.filter((_, idx) => idx % 2 === 1)} reverse />
        </div>
      </div>
    </section>
  );
}
