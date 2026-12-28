import type { MediaAsset, VideoAsset } from "@/types/common";

/** Media published on https://www.instagram.com/thegrandcasahotel/, shared by the case study and portfolio pages. */

export function grandCasaPostUrl(code: string): string {
  return `https://www.instagram.com/thegrandcasahotel/p/${code}/`;
}

function reel(
  name: string,
  code: string,
  title: string,
  duration: string,
  poster: Pick<MediaAsset, "alt" | "width" | "height">
): VideoAsset {
  return {
    id: `grand-casa-${name}-reel`,
    title: `Grand Casa: ${title}`,
    url: `/videos/grand-casa/grand-casa-${name}-reel.mp4`,
    provider: "mp4",
    poster: { src: `/images/cases/grand-casa-${name}-reel-poster.jpg`, ...poster },
    duration,
    instagramUrl: `https://www.instagram.com/reel/${code}/`,
  };
}

export const GRAND_CASA_TOUR_REEL = reel(
  "tour",
  "DZEni-nP1xR",
  "Where Every Stay Feels Special",
  "1:37",
  { alt: "Host and two staff members welcoming guests at The Grand Casa", width: 720, height: 1280 }
);

export const GRAND_CASA_DINING_REEL = reel(
  "dining",
  "DbzvZQuCPYQ",
  "Good Food, Great Drinks",
  "0:18",
  { alt: "Grilled skewers being plated in The Grand Casa restaurant", width: 1080, height: 1920 }
);

export const GRAND_CASA_POOL_REEL = reel("pool", "DdG_HPHpQto", "Meet Us by the Pool", "0:20", {
  alt: "Friends walking out to the swimming pool at The Grand Casa",
  width: 720,
  height: 1280,
});

export const GRAND_CASA_CHRISTMAS_REEL = reel(
  "christmas",
  "DeD9lRXua1P",
  "Casa Christmas Market 3.0",
  "0:43",
  {
    alt: "Animated children arriving at the star-lit Casa Christmas Market",
    width: 720,
    height: 1280,
  }
);

export const GRAND_CASA_HALLOWEEN_REEL = reel(
  "halloween",
  "DfE0pCVh2q4",
  "Casa Halloween Party",
  "0:37",
  { alt: "Dancers in black costumes for the Casa Halloween Party", width: 1080, height: 1920 }
);

export const GRAND_CASA_COUNTDOWN_POSTER: MediaAsset = {
  src: "/images/cases/grand-casa-posts/casa-countdown.jpg",
  alt: "Casa Countdown 2027 New Year's Eve line-up poster for The Grand Casa",
  width: 1080,
  height: 1300,
};

export const GRAND_CASA_CARNIVAL_POSTER: MediaAsset = {
  src: "/images/cases/grand-casa-posts/christmas-carnival.jpg",
  alt: "Siliguri's Biggest Christmas Carnival poster for The Grand Casa",
  width: 1080,
  height: 1410,
};
