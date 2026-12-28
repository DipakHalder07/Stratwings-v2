import { CLIENTS } from "@data/clients";
import { COMMERCIAL_VIDEOS } from "@data/portfolios";
import type { ClientCaseStudy } from "@/types/client";
import type { VideoAsset } from "@/types/common";

/** Reels on the home page rail, in order: one strong pick per brand. The rest live on /work. */
const HOME_REEL_IDS = [
  "nsj-reel-1",
  "grand-casa-pool-reel",
  "lod-vibe-reel",
  "nouri-hot-chocolate-reel",
  "gokul-reel-1",
  "hashtag-reel-1",
  "shree-shyam-reel-3",
  "tea-cartel-reel-2",
  "specsbunker-reel-2",
  "hirs-reel-2",
];

export interface FeaturedReelItem {
  clientName: string;
  clientSlug: string;
  industryLabel: string;
  video: VideoAsset;
}

export interface ClientAllVideos {
  films: VideoAsset[];
  reels: VideoAsset[];
  allVideos: VideoAsset[];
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
  return HOME_REEL_IDS.flatMap((reelId) => {
    for (const client of CLIENTS) {
      const video = client.reels.find((reel) => reel.id === reelId);
      if (video) {
        return [
          {
            clientName: client.name,
            clientSlug: client.slug,
            industryLabel: client.industryLabel,
            video,
          },
        ];
      }
    }
    return [];
  });
}

/**
 * Collects every commercial film and vertical reel associated with a brand case study,
 * merging client records with any matching `COMMERCIAL_VIDEOS` entries deduplicated by URL.
 */
export function getClientAllVideos(
  client: ClientCaseStudy,
  heroPosterOverride?: VideoAsset["poster"] | null
): ClientAllVideos {
  const seenUrls = new Set<string>();
  const films: VideoAsset[] = [];
  const reels: VideoAsset[] = [];

  const primaryFilm = client.documentaryVideo
    ? {
        ...client.documentaryVideo,
        poster: heroPosterOverride ?? client.documentaryVideo.poster,
      }
    : null;

  const candidateFilms: VideoAsset[] = [
    ...(primaryFilm ? [primaryFilm] : []),
    ...(client.commercialFilms ?? []),
    ...COMMERCIAL_VIDEOS.filter(
      (item) => item.caseStudySlug === client.slug
    ).map((item) => item.video),
  ];

  for (const film of candidateFilms) {
    if (!seenUrls.has(film.url)) {
      seenUrls.add(film.url);
      films.push(film);
    }
  }

  for (const reel of client.reels) {
    if (!seenUrls.has(reel.url)) {
      seenUrls.add(reel.url);
      reels.push(reel);
    }
  }

  return {
    films,
    reels,
    allVideos: [...films, ...reels],
  };
}
