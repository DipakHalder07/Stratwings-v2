import type { VideoAsset } from "@/types/common";

export type BentoOrientation = "landscape" | "portrait";

export interface BentoPackResult<T> {
  item: T;
  spanClass: string;
}

export interface ReelFeedMeta {
  clientName: string;
  title: string;
  tag: string;
}

const REEL_CLIENT_BY_ID: Record<string, string> = {
  "reel-portfolio-nsj": "NS Jewellers",
  "reel-portfolio-shree-shyam-3": "Shree Shyam Sweets",
  "reel-portfolio-shree-shyam-5": "Shree Shyam Sweets",
  "reel-portfolio-cosmos-1": "Cosmos Preschool",
  "reel-portfolio-cosmos-2": "Cosmos Preschool",
  "reel-portfolio-hashtag": "Hashtag Siliguri",
  "reel-portfolio-tea-cartel-1": "The Tea Cartel",
  "reel-portfolio-tea-cartel-2": "The Tea Cartel",
  "reel-portfolio-tea-cartel-3": "The Tea Cartel",
  "reel-portfolio-bagan-bari-1": "Bagan Bari",
  "reel-portfolio-bagan-bari-2": "Bagan Bari",
  "reel-portfolio-hirs-1": "HIRS Siliguri",
  "reel-portfolio-hirs-2": "HIRS Siliguri",
  "reel-portfolio-hirs-3": "HIRS Siliguri",
  "reel-portfolio-hirs-4": "HIRS Siliguri",
  "reel-portfolio-gokul-fresh-1": "Gokul Fresh",
  "reel-portfolio-gokul-fresh-2": "Gokul Fresh",
  "reel-portfolio-specsbunker-1": "SpecsBunker",
  "reel-portfolio-specsbunker-2": "SpecsBunker",
  "reel-portfolio-nouri": "Nouri",
  "reel-portfolio-raag": "Raag",
  "reel-portfolio-gc-1": "Grand Casa",
  "reel-portfolio-gc-2": "Grand Casa",
  "reel-portfolio-gc-3": "Grand Casa",
  "reel-portfolio-anuraaga": "Anuraaga",
  "reel-portfolio-summit": "Summit",
  "reel-portfolio-trinity": "Trinity Hotel",
  "reel-portfolio-sagar": "Banyan & Sagar",
};

/**
 * Extracts consistent client name, clean card title, and hashtag for vertical Reels
 * shown inside Cuetone bento feed cards and the fullscreen FilmTheatreModal.
 */
export function getReelFeedMeta(reel: VideoAsset): ReelFeedMeta {
  const colonIdx = reel.title.indexOf(":");
  const clientFromTitle = colonIdx > 0 ? reel.title.slice(0, colonIdx).trim() : "";
  const cleanTitle =
    colonIdx > 0 ? reel.title.slice(colonIdx + 1).trim() : reel.title;
  const clientName = REEL_CLIENT_BY_ID[reel.id] ?? (clientFromTitle || "Stratwings");
  const tag = clientName.toLowerCase().replace(/[^a-z0-9]+/g, "");

  return {
    clientName,
    title: cleanTitle || reel.title,
    tag,
  };
}

/**
 * Packs mixed landscape (16:9 films / websites) and portrait (9:16 vertical reels)
 * items into balanced 12-column desktop bento rows with zero orphan holes.
 */
export function packCuetoneBento<T extends { orientation: BentoOrientation }>(
  items: T[],
  options: { includeFourPortraitRow?: boolean } = {}
): Array<BentoPackResult<T>> {
  const { includeFourPortraitRow = true } = options;
  const landscapes = items.filter((item) => item.orientation === "landscape");
  const portraits = items.filter((item) => item.orientation === "portrait");
  const packed: Array<BentoPackResult<T>> = [];

  const push = (item: T | undefined, spanClass: string) => {
    if (item) packed.push({ item, spanClass });
  };

  let blockIndex = 0;

  while (landscapes.length > 0 && portraits.length >= 2) {
    if (includeFourPortraitRow && blockIndex === 3 && portraits.length >= 4) {
      push(portraits.shift(), "lg:col-span-3 lg:row-span-4");
      push(portraits.shift(), "lg:col-span-3 lg:row-span-4");
      push(portraits.shift(), "lg:col-span-3 lg:row-span-4");
      push(portraits.shift(), "lg:col-span-3 lg:row-span-4");
    } else if (blockIndex % 3 === 1 && landscapes.length >= 2 && portraits.length >= 2) {
      push(portraits.shift(), "lg:col-span-3 lg:row-span-4");
      push(landscapes.shift(), "lg:col-span-6 lg:row-span-2");
      push(portraits.shift(), "lg:col-span-3 lg:row-span-4");
      push(landscapes.shift(), "lg:col-span-6 lg:row-span-2");
    } else if (blockIndex % 2 === 0) {
      push(landscapes.shift(), "lg:col-span-6 lg:row-span-3");
      push(portraits.shift(), "lg:col-span-3 lg:row-span-3");
      push(portraits.shift(), "lg:col-span-3 lg:row-span-3");
    } else {
      push(portraits.shift(), "lg:col-span-3 lg:row-span-3");
      push(portraits.shift(), "lg:col-span-3 lg:row-span-3");
      push(landscapes.shift(), "lg:col-span-6 lg:row-span-3");
    }
    blockIndex += 1;
  }

  // Handle remaining items in exact 12-column rows
  while (landscapes.length > 0 || portraits.length > 0) {
    const l = landscapes.length;
    const p = portraits.length;

    if (l >= 2 && p === 1) {
      push(landscapes.shift(), "lg:col-span-5 lg:row-span-3");
      push(portraits.shift(), "lg:col-span-3 lg:row-span-3");
      push(landscapes.shift(), "lg:col-span-4 lg:row-span-3");
    } else if (l === 1 && p === 1) {
      push(landscapes.shift(), "lg:col-span-8 lg:row-span-3");
      push(portraits.shift(), "lg:col-span-4 lg:row-span-3");
    } else if (l === 4 && p === 0) {
      push(landscapes.shift(), "lg:col-span-7 lg:row-span-3");
      push(landscapes.shift(), "lg:col-span-5 lg:row-span-3");
      push(landscapes.shift(), "lg:col-span-5 lg:row-span-3");
      push(landscapes.shift(), "lg:col-span-7 lg:row-span-3");
    } else if (l >= 3 && p === 0) {
      push(landscapes.shift(), "lg:col-span-4 lg:row-span-2");
      push(landscapes.shift(), "lg:col-span-4 lg:row-span-2");
      push(landscapes.shift(), "lg:col-span-4 lg:row-span-2");
    } else if (l === 2 && p === 0) {
      push(landscapes.shift(), "lg:col-span-7 lg:row-span-3");
      push(landscapes.shift(), "lg:col-span-5 lg:row-span-3");
    } else if (l === 1 && p === 0) {
      push(landscapes.shift(), "lg:col-span-12 lg:row-span-3");
    } else if (p >= 4 && l === 0) {
      push(portraits.shift(), "lg:col-span-3 lg:row-span-4");
      push(portraits.shift(), "lg:col-span-3 lg:row-span-4");
      push(portraits.shift(), "lg:col-span-3 lg:row-span-4");
      push(portraits.shift(), "lg:col-span-3 lg:row-span-4");
    } else if (p === 3 && l === 0) {
      push(portraits.shift(), "lg:col-span-4 lg:row-span-4");
      push(portraits.shift(), "lg:col-span-4 lg:row-span-4");
      push(portraits.shift(), "lg:col-span-4 lg:row-span-4");
    } else if (p === 2 && l === 0) {
      push(portraits.shift(), "lg:col-span-6 lg:row-span-4");
      push(portraits.shift(), "lg:col-span-6 lg:row-span-4");
    } else {
      push(portraits.shift(), "lg:col-span-4 lg:row-span-4");
    }
  }

  return packed;
}

