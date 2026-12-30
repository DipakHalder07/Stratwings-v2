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

const TONE_CLASSES: Record<ClientLogoItem["logoTone"], string> = {
  "light-png": "brightness-0",
  "gold-png": "brightness-0",
  "white-png": "brightness-0",
  "paper-jpg": "mix-blend-multiply grayscale contrast-150",
  // Turns the dark badge into dark artwork on white, like every other logo
  "dark-badge": "mix-blend-multiply grayscale invert contrast-[1.8]",
};

/** Box per logo so wide wordmarks and tall marks carry the same visual weight. */
const LOGO_BOX: Record<string, string> = {
  tanishq: "h-[48px] w-[78px] lg:h-[62px] lg:w-[98px] scale-[1.15]",
  "grand-casa": "h-[52px] w-[82px] lg:h-[66px] lg:w-[102px] scale-[1.2]",
  specsbunker: "h-[39px] w-[81px] lg:h-[49px] lg:w-[102px]",
  nouri: "h-[29px] w-[87px] lg:h-[36px] lg:w-[108px]",
  summit: "h-[35px] w-[91px] lg:h-[43px] lg:w-[112px]",
  "shree-shyam-sweets": "h-[58px] w-[58px] lg:h-[72px] lg:w-[72px] scale-[1.15]",
  "gokul-fresh": "h-[54px] w-[58px] lg:h-[68px] lg:w-[70px] scale-[1.2]",
  "cosmos-preschool": "h-[41px] w-[92px] lg:h-[50px] lg:w-[116px]",
  "hirs-siliguri": "h-[38px] w-[95px] lg:h-[46px] lg:w-[120px]",
  "hashtag-siliguri": "h-[48px] w-[52px] lg:h-[60px] lg:w-[64px]",
  trinity: "h-[48px] w-[69px] lg:h-[59px] lg:w-[85px]",
  istana: "h-[58px] w-[58px] lg:h-[74px] lg:w-[74px] scale-[1.18]",
  "nidhi-tea": "h-[41px] w-[78px] lg:h-[50px] lg:w-[97px]",
  "cp-real-estate": "h-[42px] w-[83px] lg:h-[52px] lg:w-[102px]",
  sunburn: "h-[27px] w-[99px] lg:h-[34px] lg:w-[129px]",
  "relay-automation": "h-[38px] w-[57px] lg:h-[48px] lg:w-[71px]",
  "sbm-gold": "h-[24px] w-[112px] lg:h-[28px] lg:w-[144px]",
  "tea-cartel": "h-[48px] w-[52px] lg:h-[59px] lg:w-[64px]",
  "bagan-bari": "h-[52px] w-[53px] lg:h-[64px] lg:w-[66px]",
  designwale: "h-[46px] w-[53px] lg:h-[57px] lg:w-[67px]",
  nexis: "h-[25px] w-[87px] lg:h-[29px] lg:w-[106px]",
  vedas: "h-[28px] w-[98px] lg:h-[32px] lg:w-[112px]",
  zoctor: "h-[26px] w-[90px] lg:h-[30px] lg:w-[104px]",
  engineerdekho: "h-[22px] w-[104px] lg:h-[24px] lg:w-[122px]",
  alphabots: "h-[22px] w-[102px] lg:h-[24px] lg:w-[118px]",
  "ns-jewellers": "h-[58px] w-[46px] lg:h-[72px] lg:w-[56px] scale-[1.15]",
  "lod-siliguri": "h-[56px] w-[44px] lg:h-[68px] lg:w-[54px] scale-[1.15]",
  raag: "h-[50px] w-[48px] lg:h-[63px] lg:w-[59px]",
};

const CELL_CLASSES =
  "flex h-[84px] w-[132px] shrink-0 items-center justify-center border-r border-line lg:h-[112px] lg:w-[196px]";

function LogoCell({ logo, isCopy }: { logo: ClientLogoItem; isCopy: boolean }) {
  return (
    <li className={CELL_CLASSES}>
      <span className={cn("relative block", LOGO_BOX[logo.id] ?? "h-[28px] w-[91px] lg:h-[35px] lg:w-[112px]")}>
        <Image
          src={logo.logoSrc}
          alt={isCopy ? "" : logo.name}
          fill
          loading="eager"
          fetchPriority="low"
          sizes="140px"
          className={cn("object-contain", TONE_CLASSES[logo.logoTone])}
        />
      </span>
    </li>
  );
}

function LogoRow({ logos, reverse = false }: { logos: ClientLogoItem[]; reverse?: boolean }) {
  return (
    <div className="marquee-pause overflow-hidden border-b border-line motion-reduce:overflow-x-auto">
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
            className={cn("flex", isCopy && "motion-reduce:hidden")}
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

/** Two container-aligned rows of client logos gliding in opposite directions. */
export function ClientLogosSection({ logos }: ClientLogosSectionProps) {
  return (
    <section aria-label="Brands we work with" className="relative z-[1] bg-white pb-8 md:pb-12">
      <div className="container-editorial">
        <SectionHeading
          title="Brands we work with."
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
        <div data-gsap-children className="overflow-hidden border-x border-t border-line">
          <LogoRow logos={logos.filter((_, idx) => idx % 2 === 0)} />
          <LogoRow logos={logos.filter((_, idx) => idx % 2 === 1)} reverse />
        </div>
      </div>
    </section>
  );
}
