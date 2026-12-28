import type { MediaAsset, VideoAsset } from "@/types/common";

/** Media published on https://www.instagram.com/hashtagsiliguri/, shared by the case study and portfolio pages. */

function reelUrl(code: string): string {
  return `https://www.instagram.com/hashtagsiliguri/reel/${code}/`;
}

export function hashtagPostUrl(code: string): string {
  return `https://www.instagram.com/hashtagsiliguri/p/${code}/`;
}

export const HASHTAG_HANGOVER_REEL: VideoAsset = {
  id: "hashtag-hangover-reel",
  title: "Hashtag Siliguri: The Last Hangover 2026",
  url: "/videos/hashtag/hashtag-hangover-reel.mp4",
  provider: "mp4",
  poster: {
    src: "/images/cases/hashtag-hangover-reel-poster.jpg",
    alt: "Party guest asleep at a table with wine and a sparkler drink at Hashtag Siliguri",
    width: 720,
    height: 1280,
  },
  duration: "0:26",
  instagramUrl: reelUrl("DhXWkk5BkN6"),
};

export const HASHTAG_CAKE_MIXING_REEL: VideoAsset = {
  id: "hashtag-cake-mixing-reel",
  title: "Hashtag Siliguri: A Sweetest Tradition of the Season",
  url: "/videos/hashtag/hashtag-cake-mixing-reel.mp4",
  provider: "mp4",
  poster: {
    src: "/images/cases/hashtag-cake-mixing-reel-poster.jpg",
    alt: "Chefs in Santa hats pouring spirits over Christmas cake fruit at Hashtag Siliguri",
    width: 720,
    height: 1280,
  },
  duration: "0:31",
  instagramUrl: reelUrl("DhMu2nCNXR7"),
};

export const HASHTAG_WINTER_MENU_REEL: VideoAsset = {
  id: "hashtag-winter-menu-reel",
  title: "Hashtag Siliguri: Winter Delicacies",
  url: "/videos/hashtag/hashtag-winter-menu-reel.mp4",
  provider: "mp4",
  poster: {
    src: "/images/cases/hashtag-winter-menu-reel-poster.jpg",
    alt: "Winter Delicacies title over a plated dish on a marble table at Hashtag Siliguri",
    width: 1080,
    height: 1920,
  },
  duration: "0:18",
  instagramUrl: reelUrl("DgsONeyBQf5"),
};

function post(name: string, alt: string): MediaAsset {
  return { src: `/images/cases/hashtag-posts/${name}.jpg`, alt, width: 1080, height: 1350 };
}

export const HASHTAG_DJ_SIMRAN_POSTER = post(
  "dj-simran",
  "DJ Simran New Year's Eve poster for The Last Hangover 2026 at Hashtag Siliguri"
);

export const HASHTAG_HANGOVER_POSTER = post(
  "last-hangover",
  "The Last Hangover 2026 teaser poster in red and gold for Hashtag Siliguri"
);

export const HASHTAG_SANTA_SLIDES: MediaAsset[] = [
  post("santa-gift-1", "Santa placing a strawberry on a Baked Alaska in a Hashtag Siliguri banner"),
  post("santa-gift-2", "Christmas card banner reading A surprise is waiting at Hashtag"),
];

export const HASHTAG_PERFECT_POUR_SLIDES: MediaAsset[] = [
  post("perfect-pour-1", "Your perfect pour banner with an orange cocktail for Hashtag Siliguri"),
  post("perfect-pour-2", "Handwritten note banner: That's how evenings are meant to unfold at Hashtag"),
];
