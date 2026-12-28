import type { MediaAsset, VideoAsset } from "@/types/common";

/** Media published on https://www.instagram.com/raaagsiliguri/, shared by the case study and portfolio pages. */

function reelUrl(code: string): string {
  return `https://www.instagram.com/raaagsiliguri/reel/${code}/`;
}

export function raagPostUrl(code: string): string {
  return `https://www.instagram.com/raaagsiliguri/p/${code}/`;
}

export const RAAG_RHYTHM_FILM: VideoAsset = {
  id: "raag-rhythm-film",
  title: "Raag: A Place With Its Own Rhythm",
  url: "/videos/raag/raag-rhythm-film.mp4",
  provider: "mp4",
  poster: {
    src: "/images/cases/raag-rhythm-film-poster.jpg",
    alt: "Three friends raising glasses under the neon sign at Raag in Siliguri",
    width: 1276,
    height: 718,
  },
  duration: "0:10",
  instagramUrl: reelUrl("DdGn8Yfxhr2"),
};

export const RAAG_JINGLE_RAVE_REEL: VideoAsset = {
  id: "raag-jingle-rave-reel",
  title: "Raag: Jingle Rave with Paji Live",
  url: "/videos/raag/raag-jingle-rave-reel.mp4",
  provider: "mp4",
  poster: {
    src: "/images/cases/raag-jingle-rave-reel-poster.jpg",
    alt: "Paji holding sparklers in a green tinsel garland for Raag's Jingle Rave",
    width: 720,
    height: 1280,
  },
  duration: "0:15",
  instagramUrl: reelUrl("DhKIqwUxFO-"),
};

export const RAAG_FINAL_CHAPTER_POSTER: MediaAsset = {
  src: "/images/cases/raag-posts/final-chapter.jpg",
  alt: "Final Chapter New Year Eve 2027 poster in red and gold for Raag",
  width: 1080,
  height: 1353,
};

export const RAAG_NYE_EDITION_POSTER: MediaAsset = {
  src: "/images/cases/raag-posts/nye-edition.jpg",
  alt: "Final Chapter NYE Edition poster with a gold horse on a midnight clock for Raag",
  width: 720,
  height: 900,
};

function nyePost(name: string, alt: string): MediaAsset {
  return { src: `/images/cases/raag-posts/${name}.jpg`, alt, width: 1080, height: 1350 };
}

export const RAAG_NYE_LIVE_POSTER = nyePost(
  "nye-live",
  "NYE Live at Raag poster featuring Rudraksh and DJ Bishal"
);

export const RAAG_UNLIMITED_FOOD_POSTER = nyePost(
  "unlimited-food",
  "Unlimited food and fusion cocktails New Year's Eve poster for Raag"
);

export const RAAG_NEW_BEGINNINGS_POSTER = nyePost(
  "new-beginnings",
  "Let's toast to new beginnings poster, open till 3 AM at Raag"
);
