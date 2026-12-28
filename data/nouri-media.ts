import type { MediaAsset, VideoAsset } from "@/types/common";

/** Media published on https://www.instagram.com/nouri_cafe/, shared by the case study and portfolio pages. */

function reelUrl(code: string): string {
  return `https://www.instagram.com/nouri_cafe/reel/${code}/`;
}

function carouselSlides(folder: string, alts: string[]): MediaAsset[] {
  return alts.map((alt, idx) => ({
    src: `/images/cases/${folder}/slide-${idx + 1}.jpg`,
    alt,
    width: 1080,
    height: 1350,
  }));
}

export const NOURI_PICK_ONE_FILM: VideoAsset = {
  id: "nouri-pick-one-film",
  title: "Nouri: The Plan Was to Pick One",
  url: "/videos/nouri/nouri-pick-one-film.mp4",
  provider: "mp4",
  poster: {
    src: "/images/cases/nouri-pick-one-film-poster.jpg",
    alt: "Nouri table with a curry bowl, pita pockets, nachos, and a berry smoothie",
    width: 1280,
    height: 720,
  },
  duration: "0:32",
  instagramUrl: reelUrl("Dg4FrU5uTxq"),
};

export const NOURI_BRAND_ANIMATION: VideoAsset = {
  id: "nouri-brand-animation",
  title: "Nouri: Eat Well, Feel Whole Logo Animation",
  url: "/videos/nouri/nouri-brand-animation.mp4",
  provider: "mp4",
  poster: {
    src: "/images/cases/nouri-brand-animation-poster.jpg",
    alt: "Nouri logo with the line Eat Well, Feel Whole on a cream background",
    width: 960,
    height: 720,
  },
  duration: "0:20",
  instagramUrl: reelUrl("Ddx4Io1TtQS"),
};

export const NOURI_HOT_CHOCOLATE_REEL: VideoAsset = {
  id: "nouri-hot-chocolate-reel",
  title: "Nouri: Hot Chocolate, Three Ways",
  url: "/videos/nouri/nouri-hot-chocolate-reel.mp4",
  provider: "mp4",
  poster: {
    src: "/images/cases/nouri-hot-chocolate-reel-poster.jpg",
    alt: "Nouri hot chocolate topped with a toasted marshmallow on a festive table",
    width: 1080,
    height: 1920,
  },
  duration: "0:38",
  instagramUrl: reelUrl("DhVJZxxOt3n"),
};

export const NOURI_OPENING_DAY_REEL: VideoAsset = {
  id: "nouri-opening-day-reel",
  title: "Nouri: 30 Minutes Before Opening",
  url: "/videos/nouri/nouri-opening-day-reel.mp4",
  provider: "mp4",
  poster: {
    src: "/images/cases/nouri-opening-day-reel-poster.jpg",
    alt: "Nouri storefront in Siliguri with Open Now written across the window",
    width: 720,
    height: 1280,
  },
  duration: "0:30",
  instagramUrl: reelUrl("DgmAEknA1iR"),
};

export const NOURI_GOOD_HEALTH_REEL: VideoAsset = {
  id: "nouri-good-health-reel",
  title: "Nouri: A Bowl of Good Health",
  url: "/videos/nouri/nouri-good-health-reel.mp4",
  provider: "mp4",
  poster: {
    src: "/images/cases/nouri-good-health-reel-poster.jpg",
    alt: "Two hands holding a fresh Nouri bowl with a leaf sprouting from it",
    width: 1080,
    height: 1920,
  },
  duration: "0:18",
  instagramUrl: reelUrl("DeI-9myzeno"),
};

export const NOURI_CHRISTMAS_REEL: VideoAsset = {
  id: "nouri-christmas-reel",
  title: "Nouri: Merry Christmas 3D Film",
  url: "/videos/nouri/nouri-christmas-reel.mp4",
  provider: "mp4",
  poster: {
    src: "/images/cases/nouri-christmas-reel-poster.jpg",
    alt: "3D Nouri logo in a red Christmas set with a tree, lights, and gifts",
    width: 1080,
    height: 1440,
  },
  duration: "0:23",
  instagramUrl: reelUrl("DhXmNNbOfVd"),
};

export const NOURI_COFFEE_SLIDES = carouselSlides("nouri-coffee-carousel", [
  "That coffee looks good: espresso dripping, Nouri banner",
  "Wait for the first drip: espresso machine, Nouri banner",
  "Now imagine that first sip: latte art in a white cup, Nouri banner",
  "Your coffee craving has an address: Nouri closing banner",
]);

export const NOURI_HOT_CHOCOLATE_SLIDES = carouselSlides("nouri-hot-chocolate-carousel", [
  "Dark hot chocolate with a toasted marshmallow, Nouri banner",
  "Too thick to rush: Nouri dark hot chocolate banner",
  "One sip, zero regrets: Nouri dark hot chocolate banner",
  "Come taste it hot: Nouri dark, jaggery, and coffee-infused hot chocolate banner",
]);

export const NOURI_BERRY_SLIDES = carouselSlides("nouri-berry-blast-carousel", [
  "Pink never looked so tempting: close-up of the Nouri Berry Blast bowl",
  "Nouri Berry Blast bowl with strawberries, blueberries, and granola",
  "Full Nouri Berry Blast smoothie bowl on a wooden table",
]);

export const NOURI_TEASER_SLIDES = carouselSlides("nouri-teaser-carousel", [
  "The menu says food? Nouri pre-launch teaser banner",
  "More like, food with benefits: walking vegetables illustration for Nouri",
  "Nouri coming soon banner",
]);

export function nouriPostUrl(code: string): string {
  return `https://www.instagram.com/nouri_cafe/p/${code}/`;
}
