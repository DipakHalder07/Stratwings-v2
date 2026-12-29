import {
  BRAND_POST_PORTFOLIO,
  COMMERCIAL_VIDEOS,
  VERTICAL_REELS_PORTFOLIO,
  WEBSITE_PORTFOLIO,
  type WebsitePortfolioItem,
} from "@data/portfolios";
import { HOTEL_VIDEOS } from "@data/hotel-media";
import { getReelFeedMeta } from "@/components/work/reel-meta";
import type { MediaAsset, VideoAsset } from "@/types/common";

export type MixedWorkItem =
  | {
      id: string;
      kind: "video";
      title: string;
      tag: string;
      ctaLabel: string;
      video: VideoAsset;
      clientName: string;
    }
  | {
      id: string;
      kind: "photo";
      title: string;
      tag: string;
      ctaLabel: string;
      image: MediaAsset;
      slides?: MediaAsset[];
    }
  | { id: string; kind: "website"; site: WebsitePortfolioItem };

/** Films, reels, brand posts and websites combined into the one feed behind the "All" tab. */
function buildAllWork(): MixedWorkItem[] {
  const seenSrc = new Set<string>();
  const seenVideoUrl = new Set<string>();

  const filmItems: MixedWorkItem[] = [];
  for (const item of COMMERCIAL_VIDEOS) {
    if (seenSrc.has(item.video.poster.src) || seenVideoUrl.has(item.video.url)) continue;
    seenSrc.add(item.video.poster.src);
    seenVideoUrl.add(item.video.url);
    filmItems.push({
      id: item.id,
      kind: "video",
      title: item.title,
      tag: item.client.toLowerCase().replace(/[^a-z0-9]+/g, ""),
      ctaLabel: "Watch Film",
      video: item.video,
      clientName: item.client,
    });
  }

  const reelItems: MixedWorkItem[] = [];
  for (const reel of VERTICAL_REELS_PORTFOLIO) {
    if (seenSrc.has(reel.poster.src) || seenVideoUrl.has(reel.url)) continue;
    seenSrc.add(reel.poster.src);
    seenVideoUrl.add(reel.url);
    const meta = getReelFeedMeta(reel);
    reelItems.push({
      id: `all-${reel.id}`,
      kind: "video",
      title: meta.title,
      tag: meta.tag,
      ctaLabel: "Watch Reel",
      video: reel,
      clientName: meta.clientName,
    });
  }

  const brandPostItems: MixedWorkItem[] = [];
  for (const post of BRAND_POST_PORTFOLIO) {
    if (post.src.includes("-cover.") || seenSrc.has(post.src)) continue;
    seenSrc.add(post.src);
    const primary: MediaAsset = {
      src: post.src,
      alt: post.alt,
      width: post.width,
      height: post.height,
    };
    brandPostItems.push({
      id: `all-${post.id}`,
      kind: "photo",
      title: post.title,
      tag: post.client.toLowerCase().replace(/[^a-z0-9]+/g, ""),
      ctaLabel: post.slides ? `View ${post.slides.length} Slides` : "View Creative",
      image: primary,
      // Only genuine multi-slide posts cycle on hover
      slides: post.slides,
    });
    if (brandPostItems.length >= 6) break;
  }

  const websiteItems: MixedWorkItem[] = [];
  for (const site of WEBSITE_PORTFOLIO) {
    if (seenSrc.has(site.image.src)) continue;
    seenSrc.add(site.image.src);
    websiteItems.push({
      id: `all-${site.id}`,
      kind: "website",
      site,
    });
    if (websiteItems.length >= 3) break;
  }

  // Round-robin media types so rows mix films, reels, banners, and websites
  const interleaved: MixedWorkItem[] = [];
  const maxLen = Math.max(
    filmItems.length,
    reelItems.length,
    brandPostItems.length,
    websiteItems.length
  );
  for (let i = 0; i < maxLen; i++) {
    if (filmItems[i]) interleaved.push(filmItems[i]!);
    if (reelItems[i]) interleaved.push(reelItems[i]!);
    if (brandPostItems[i]) interleaved.push(brandPostItems[i]!);
    if (websiteItems[i]) interleaved.push(websiteItems[i]!);
  }

  // Hotel films always close the feed
  for (const video of HOTEL_VIDEOS) {
    const meta = getReelFeedMeta(video);
    interleaved.push({
      id: `all-${video.id}`,
      kind: "video",
      title: meta.title,
      tag: meta.tag,
      ctaLabel: video.poster.width > video.poster.height ? "Watch Film" : "Watch Reel",
      video,
      clientName: meta.clientName,
    });
  }

  return interleaved;
}

export const ALL_WORK: MixedWorkItem[] = buildAllWork();
