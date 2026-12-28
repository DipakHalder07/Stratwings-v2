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
  tanishq: "h-[62px] w-[100px] lg:h-[78px] lg:w-[126px]",
  "grand-casa": "h-[66px] w-[104px] lg:h-[84px] lg:w-[130px]",
  specsbunker: "h-[56px] w-[116px] lg:h-[70px] lg:w-[146px]",
  nouri: "h-[42px] w-[124px] lg:h-[52px] lg:w-[154px]",
  summit: "h-[50px] w-[130px] lg:h-[62px] lg:w-[160px]",
  "shree-shyam-sweets": "h-[118px] w-[118px] lg:h-[146px] lg:w-[146px]",
  "gokul-fresh": "h-[70px] w-[74px] lg:h-[88px] lg:w-[92px]",
  "cosmos-preschool": "h-[58px] w-[132px] lg:h-[72px] lg:w-[166px]",
  "hirs-siliguri": "h-[54px] w-[136px] lg:h-[66px] lg:w-[172px]",
  "hashtag-siliguri": "h-[68px] w-[74px] lg:h-[86px] lg:w-[92px]",
  trinity: "h-[68px] w-[98px] lg:h-[84px] lg:w-[122px]",
  istana: "h-[78px] w-[78px] lg:h-[98px] lg:w-[98px]",
  "nidhi-tea": "h-[58px] w-[112px] lg:h-[72px] lg:w-[138px]",
  "cp-real-estate": "h-[60px] w-[118px] lg:h-[74px] lg:w-[146px]",
  sunburn: "h-[38px] w-[142px] lg:h-[48px] lg:w-[184px]",
  "relay-automation": "h-[54px] w-[82px] lg:h-[68px] lg:w-[102px]",
  "sbm-gold": "h-[28px] w-[146px] lg:h-[34px] lg:w-[190px]",
  "tea-cartel": "h-[68px] w-[74px] lg:h-[84px] lg:w-[92px]",
  "bagan-bari": "h-[74px] w-[76px] lg:h-[92px] lg:w-[94px]",
  designwale: "h-[66px] w-[76px] lg:h-[82px] lg:w-[96px]",
  nexis: "h-[36px] w-[124px] lg:h-[42px] lg:w-[152px]",
  vedas: "h-[36px] w-[128px] lg:h-[40px] lg:w-[144px]",
  zoctor: "h-[34px] w-[120px] lg:h-[38px] lg:w-[136px]",
  engineerdekho: "h-[26px] w-[136px] lg:h-[28px] lg:w-[158px]",
  alphabots: "h-[26px] w-[134px] lg:h-[28px] lg:w-[156px]",
  "ns-jewellers": "h-[78px] w-[58px] lg:h-[96px] lg:w-[72px]",
  "lod-siliguri": "h-[74px] w-[56px] lg:h-[92px] lg:w-[68px]",
  raag: "h-[72px] w-[68px] lg:h-[90px] lg:w-[84px]",
};

const CELL_CLASSES =
  "flex h-[128px] w-[190px] shrink-0 items-center justify-center border-r border-line lg:h-[172px] lg:w-[280px]";

function LogoCell({ logo, isCopy }: { logo: ClientLogoItem; isCopy: boolean }) {
  const image = (
    <span className={cn("relative block", LOGO_BOX[logo.id] ?? "h-[40px] w-[130px] lg:h-[50px] lg:w-[160px]")}>
      <Image
        src={logo.logoSrc}
        alt={isCopy ? "" : logo.name}
        fill
        loading="eager"
        sizes="200px"
        className={cn("object-contain", TONE_CLASSES[logo.logoTone])}
      />
    </span>
  );

  if (!logo.slug) return <li className={CELL_CLASSES}>{image}</li>;

  return (
    <li className={CELL_CLASSES}>
      <Link
        href={`/work/${logo.slug}`}
        aria-label={`${logo.name}: view case study`}
        tabIndex={isCopy ? -1 : undefined}
        className="flex h-full w-full items-center justify-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ink"
      >
        {image}
      </Link>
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

/** Two full-width rows of client logos gliding in opposite directions. */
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
      </div>
      <div data-gsap-children className="border-t border-line">
        <LogoRow logos={logos.filter((_, idx) => idx % 2 === 0)} />
        <LogoRow logos={logos.filter((_, idx) => idx % 2 === 1)} reverse />
      </div>
    </section>
  );
}
