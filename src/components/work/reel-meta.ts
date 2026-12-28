import type { VideoAsset } from "@/types/common";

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
