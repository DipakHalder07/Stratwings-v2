import { CLIENTS } from "@data/clients";
import type { ClientCaseStudy } from "@/types/client";
import type { VideoAsset } from "@/types/common";

export interface FeaturedReelItem {
  clientName: string;
  clientSlug: string;
  industryLabel: string;
  video: VideoAsset;
}

/**
 * CMS-agnostic Client & Portfolio repository.
 */
export async function getAllClients(): Promise<ClientCaseStudy[]> {
  return CLIENTS;
}

export async function getFeaturedClients(): Promise<ClientCaseStudy[]> {
  return CLIENTS.filter((client) => client.featuredOnHome);
}

export async function getClientBySlug(
  slug: string
): Promise<ClientCaseStudy | undefined> {
  return CLIENTS.find((client) => client.slug === slug);
}

export async function getFeaturedReels(): Promise<FeaturedReelItem[]> {
  return CLIENTS.flatMap((client) =>
    client.reels.map((video) => ({
      clientName: client.name,
      clientSlug: client.slug,
      industryLabel: client.industryLabel,
      video,
    }))
  );
}
