import Image from "next/image";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import type { ClientCaseStudy } from "@/types/client";

export interface ClientLogoAsset {
  src: string;
  width: number;
  height: number;
  className?: string;
}

interface BannerArt {
  /** Short result line; the full `keyStat.label` is too long for a card. */
  label: string;
  logo?: ClientLogoAsset;
  /** Real client photography only. Without it the banner shows the client name instead. */
  photo?: { src: string; alt: string; position?: string };
}

const BANNER_ART: Record<string, BannerArt> = {
  "ns-jewellers": {
    label: "Bridal heritage campaign",
    logo: { src: "/images/brands/nsj-official.png", width: 755, height: 1024 },
    photo: {
      src: "/images/cases/nsj-film-poster.jpg",
      alt: "NS Jewellers bridal campaign film frame",
      position: "50% 38%",
    },
  },
  "lod-siliguri": {
    label: "Lounge identity and launch",
    logo: { src: "/images/brands/lod-siliguri.png", width: 225, height: 308 },
    photo: {
      src: "/images/cases/lod-heart-wall.jpg",
      alt: "Heart-shaped neon wall inside LOD Siliguri",
      position: "50% 58%",
    },
  },
  "shree-shyam-sweets": {
    label: "Commercials and festive Reels",
    logo: {
      src: "/images/brands/shree-shyam-mark.png",
      width: 618,
      height: 646,
    },
    photo: {
      src: "/images/cases/shree-shyam-reel-2.jpg",
      alt: "Host inside the Shree Shyam Sweets store",
      position: "42% 50%",
    },
  },
  nouri: {
    label: "Brand identity and launch film",
    logo: { src: "/images/brands/nouri.png", width: 1024, height: 347 },
    photo: {
      src: "/images/cases/nouri-still-2.jpg",
      alt: "Nouri Restaurant storefront in Siliguri",
      position: "14% 50%",
    },
  },
  raag: {
    label: "Campaign reach in 60 days",
    logo: { src: "/images/brands/raag.png", width: 192, height: 210 },
    photo: {
      src: "/images/cases/raag-rhythm-film-poster.jpg",
      alt: "Friends raising glasses under the neon sign at Raag",
      position: "100% 50%",
    },
  },
  "grand-casa": {
    label: "Direct room and banquet inquiries",
    logo: { src: "/images/brands/grand-casa.png", width: 759, height: 519 },
    photo: {
      src: "/images/real/grand-casa-dining.jpg",
      alt: "Couple dining at Grand Casa",
    },
  },
  "cosmos-preschool": {
    label: "Admissions across 3 campuses",
    logo: { src: "/images/brands/cosmos-preschool.png", width: 450, height: 197 },
    photo: {
      src: "/images/cases/cosmos-campus-play.jpg",
      alt: "Cosmos Global Pre-School students in the outdoor play area",
      position: "52% 50%",
    },
  },
  "hashtag-siliguri": {
    label: "Nightlife and mixology",
    logo: { src: "/images/brands/hashtag-siliguri.png", width: 968, height: 903 },
    photo: {
      src: "/images/cases/hashtag-film-2.jpg",
      alt: "Craft cocktail and pasta at Hashtag Siliguri",
      position: "62% 50%",
    },
  },
  "tea-cartel": {
    label: "Specialty tea storytelling",
    logo: { src: "/images/brands/tea-cartel.png", width: 1104, height: 1007 },
    photo: {
      src: "/images/cases/tea-cartel-reel-2.jpg",
      alt: "The Tea Cartel green tea steeping in a glass mug",
      position: "50% 82%",
    },
  },
  "bagan-bari": {
    label: "Family chai stories",
    logo: { src: "/images/brands/bagan-bari.png", width: 1600, height: 1572 },
    photo: {
      src: "/images/cases/bagan-bari-kitchen.jpg",
      alt: "Father brewing morning chai in the Bagan Bari film",
      position: "52% 50%",
    },
  },
  designwale: {
    label: "Interior and turnkey delivery",
    logo: { src: "/images/brands/designwale.png", width: 608, height: 524 },
    photo: {
      src: "/images/cases/designwale-film-1.jpg",
      alt: "Completed apartment living room by Designwale",
      position: "88% 50%",
    },
  },
  "hirs-siliguri": {
    label: "Campus life and admissions",
    logo: { src: "/images/brands/hirs-siliguri.png", width: 766, height: 293 },
    photo: {
      src: "/images/cases/hirs-film-1.jpg",
      alt: "HIRS Siliguri student in blazer and school tie",
      position: "58% 50%",
    },
  },
  "gokul-fresh": {
    label: "Mithai and café campaigns",
    logo: { src: "/images/brands/gokul-fresh.png", width: 471, height: 456 },
    photo: {
      src: "/images/cases/gokul-reel-1.jpg",
      alt: "Gokul Fresh assorted mithai gift box",
      position: "50% 30%",
    },
  },
  specsbunker: {
    label: "Diwali film and eyewear Reels",
    logo: { src: "/images/brands/specsbunker-official.png", width: 498, height: 246 },
    photo: {
      src: "/images/cases/specsbunker-reel-2.jpg",
      alt: "Shopper wearing oval sunglasses at SpecsBunker",
      position: "50% 38%",
    },
  },
};

export function getClientLogo(slug: string): ClientLogoAsset | undefined {
  return BANNER_ART[slug]?.logo;
}

interface CaseStudyBannerProps {
  client: ClientCaseStudy;
  priority?: boolean;
}

/**
 * 16:9 case study card: brand-tinted panel (logo + one result) beside an unobstructed client photo.
 * Type is sized in container units so the card keeps its proportions at every width.
 */
export function CaseStudyBanner({ client, priority = false }: CaseStudyBannerProps) {
  const art = BANNER_ART[client.slug];
  const photo = art ? art.photo : client.coverImage;
  const logo = art?.logo;

  return (
    <div
      data-theme-fixed
      className="@container relative aspect-video w-full overflow-hidden rounded-[12px] ring-1 ring-black/[0.06] dark:ring-white/10 select-none"
    >
      <div className="flex h-full w-full">
        <div
          className="flex w-[43%] shrink-0 flex-col justify-between p-[5cqw] text-[#0E0E11]"
          style={{
            backgroundColor: `color-mix(in srgb, ${client.accentHex} 9%, #FFFFFF)`,
          }}
        >
          <div className="flex h-[17cqw] items-start">
            {logo ? (
              <Image
                src={logo.src}
                alt=""
                width={logo.width}
                height={logo.height}
                loading={priority ? "eager" : "lazy"}
                sizes="180px"
                className={`h-auto max-h-full w-auto max-w-[27cqw] object-contain object-left-top mix-blend-multiply ${logo.className ?? ""}`}
              />
            ) : photo ? (
              <span className="font-display text-[5cqw] leading-none font-bold tracking-[-0.02em]">
                {client.logoText}
              </span>
            ) : null}
          </div>

          <div>
            <p className="font-display text-[7.4cqw] leading-none font-bold tracking-[-0.04em] whitespace-nowrap">
              {client.keyStat.value}
            </p>
            <p className="mt-[2cqw] text-[max(3.3cqw,11px)] leading-[1.35] text-[#3F3F46]">
              {art?.label ?? client.keyStat.label}
            </p>
          </div>
        </div>

        {photo ? (
          <div className="relative flex-1 bg-[#EFECE6]">
            <SkeletonImage
              src={photo.src}
              alt={photo.alt}
              fill
              priority={priority}
              loading={priority ? "eager" : "lazy"}
              sizes="(min-width: 1024px) 22vw, (min-width: 640px) 28vw, 55vw"
              className="object-cover"
              style={{ objectPosition: art?.photo?.position }}
              skeletonTone="light"
              skeletonSize="md"
            />
          </div>
        ) : (
          <div
            className="flex flex-1 items-end p-[5cqw]"
            style={{ backgroundColor: `color-mix(in srgb, ${client.accentHex} 62%, #0E0E11)` }}
          >
            <span className="font-display text-[9cqw] leading-[1.02] font-bold tracking-[-0.04em] text-white">
              {client.name}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
