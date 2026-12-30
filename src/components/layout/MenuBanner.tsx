import Image from "next/image";
import { cn } from "@/lib/utils";

export interface MenuBannerContent {
  href: string;
  /** Headline lines; the last one sits on the highlight strip. */
  lines: string[];
  caption: string;
  photo: { src: string; position: string };
  background: string;
  highlight: string;
  tone: "light" | "dark";
}

/** The two campaign banners shared by the Solutions and About menus. */
export const MENU_BANNERS: MenuBannerContent[] = [
  {
    href: "/work/ns-jewellers",
    lines: ["A bridal film", "made to feel", "timeless"],
    caption: "NS Jewellers: Bridal jewellery identity & campaign film",
    photo: { src: "/images/cases/nsj-temple-reel-poster.jpg", position: "50% 34%" },
    background: "#3A1220",
    highlight: "#F3C46B",
    tone: "dark",
  },
  {
    href: "/work/nouri",
    lines: ["Fresh brand,", "fresh food,", "full launch"],
    caption: "Nouri: Fresh brand identity & Siliguri launch films",
    photo: { src: "/images/cases/nouri-good-health-reel-poster.jpg", position: "50% 100%" },
    background: "#FEEBCB",
    highlight: "#D95114",
    tone: "light",
  },
];

/**
 * 16:9 campaign banner: headline on a flat colour canvas that the photo fades into, so the text
 * never sits on the photography. Type is sized in container units to keep its proportions.
 */
export function MenuBanner({ banner }: { banner: MenuBannerContent }) {
  const leadLines = banner.lines.slice(0, -1);
  const isDark = banner.tone === "dark";

  return (
    <div
      data-theme-fixed
      className="@container relative aspect-video w-full overflow-hidden rounded-xl"
      style={{ backgroundColor: banner.background }}
    >
      <div className="absolute inset-y-0 right-0 w-[56%] [mask-image:linear-gradient(to_right,transparent,#000_38%)]">
        <Image
          src={banner.photo.src}
          alt=""
          fill
          sizes="280px"
          className="object-cover"
          style={{ objectPosition: banner.photo.position }}
        />
      </div>
      <p
        className={cn(
          "absolute inset-y-0 left-[6cqw] flex flex-col items-start justify-center font-display text-[7cqw] leading-[1.16] font-bold tracking-[-0.04em] whitespace-nowrap",
          isDark ? "text-white" : "text-[#0E0E11]"
        )}
      >
        {leadLines.map((line) => (
          <span key={line}>{line}</span>
        ))}
        <span
          className={cn("mt-[0.8cqw] -ml-[1.2cqw] px-[1.2cqw] pb-[0.5cqw]", isDark ? "text-[#0E0E11]" : "text-white")}
          style={{ backgroundColor: banner.highlight }}
        >
          {banner.lines.at(-1)}
        </span>
      </p>
    </div>
  );
}
