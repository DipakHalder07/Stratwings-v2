import type { MediaAsset, VideoAsset } from "@/types/common";

/** Media published on https://www.instagram.com/lod_siliguri/, shared by the case study and portfolio pages. */

function reelUrl(code: string): string {
  return `https://www.instagram.com/lod_siliguri/reel/${code}/`;
}

export function lodPostUrl(code: string): string {
  return `https://www.instagram.com/lod_siliguri/p/${code}/`;
}

export const LOD_FOOD_REEL: VideoAsset = {
  id: "lod-food-reel",
  title: "LOD Siliguri: Ask for the Best",
  url: "/videos/lod/lod-food-reel.mp4",
  provider: "mp4",
  poster: {
    src: "/images/cases/lod-food-reel-poster.jpg",
    alt: "Kebabs, grilled chicken, pizza, and dips on a table at LOD Siliguri",
    width: 1080,
    height: 1920,
  },
  duration: "0:29",
  instagramUrl: reelUrl("Dg4IeH9hsA7"),
};

export const LOD_WINTER_DESSERT_REEL: VideoAsset = {
  id: "lod-winter-dessert-reel",
  title: "LOD Siliguri: Your Winter Sweet Obsession",
  url: "/videos/lod/lod-winter-dessert-reel.mp4",
  provider: "mp4",
  poster: {
    src: "/images/cases/lod-winter-dessert-reel-poster.jpg",
    alt: "Guest enjoying dessert in the red-lit LOD Siliguri lounge",
    width: 1080,
    height: 1920,
  },
  duration: "0:26",
  instagramUrl: reelUrl("DhKJ85mh4bT"),
};

export const LOD_VIBE_REEL: VideoAsset = {
  id: "lod-vibe-reel",
  title: "LOD Siliguri: A Vibe of Its Own",
  url: "/videos/lod/lod-vibe-reel.mp4",
  provider: "mp4",
  poster: {
    src: "/images/cases/lod-vibe-reel-poster.jpg",
    alt: "Guest holding a red drink in front of the heart-shaped LOD neon wall",
    width: 720,
    height: 1280,
  },
  duration: "0:17",
  instagramUrl: reelUrl("DgmpOCnBIVR"),
};

export const LOD_NYE_LINEUP_POSTER: MediaAsset = {
  src: "/images/cases/lod-posters/nye-lineup.jpg",
  alt: "One Last Dance 2026 poster with three DJs for New Year's Eve at LOD Siliguri",
  width: 1080,
  height: 1410,
};

export const LOD_ONE_LAST_DANCE_POSTER: MediaAsset = {
  src: "/images/cases/lod-posters/one-last-dance.jpg",
  alt: "One Last Dance 2026 poster with a gold pocket watch and fireworks for LOD Siliguri",
  width: 1080,
  height: 1350,
};

export const LOD_DOOM_POSTER: MediaAsset = {
  src: "/images/cases/lod-posters/doom-mrp-night.jpg",
  alt: "MRP Night at LOD poster with an armoured figure raising a glass at the bar",
  width: 1080,
  height: 1350,
};

export const LOD_SANTA_POSTER: MediaAsset = {
  src: "/images/cases/lod-posters/santa-mrp-night.jpg",
  alt: "Santa Just Crashed at LOD poster for Wednesday MRP Night",
  width: 1080,
  height: 1410,
};

export const LOD_WINTER_SLIDES: MediaAsset[] = [
  "Winter Special with a little magic: LOD Siliguri dessert banner",
  "Strawberry tart banner for LOD Siliguri",
  "Chocolate strawberry banner for LOD Siliguri",
  "Carrot cake banner for LOD Siliguri",
].map((alt, idx) => ({
  src: `/images/cases/lod-winter-carousel/slide-${idx + 1}.jpg`,
  alt,
  width: 1080,
  height: 1350,
}));
