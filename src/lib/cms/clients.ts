import { CLIENTS } from "@data/clients";
import type { ClientCaseStudy } from "@/types/client";
import type { IndustrySlug, ServiceSlug, VideoAsset } from "@/types/common";

export interface FeaturedReelItem {
  clientName: string;
  clientSlug: string;
  industryLabel: string;
  video: VideoAsset;
}

/**
 * CMS-agnostic Client & Portfolio repository.
 * Swap these async implementations to Sanity GROQ queries later with zero component changes.
 */
export async function getAllClients(): Promise<ClientCaseStudy[]> {
  return CLIENTS;
}

export async function getFeaturedClients(): Promise<ClientCaseStudy[]> {
  return CLIENTS.filter((client) => client.featuredOnHome);
}

export async function getClientBySlug(slug: string): Promise<ClientCaseStudy | undefined> {
  return CLIENTS.find((client) => client.slug === slug);
}

export async function getNextClient(currentSlug: string): Promise<ClientCaseStudy> {
  const idx = CLIENTS.findIndex((c) => c.slug === currentSlug);
  const nextIndex = idx === -1 ? 0 : (idx + 1) % CLIENTS.length;
  return CLIENTS[nextIndex];
}

export async function getClientsByFilter(filters: {
  industry?: IndustrySlug;
  service?: ServiceSlug;
}): Promise<ClientCaseStudy[]> {
  return CLIENTS.filter((client) => {
    const matchIndustry = !filters.industry || client.industry === filters.industry;
    const matchService = !filters.service || client.services.includes(filters.service);
    return matchIndustry && matchService;
  });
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

