import type { MediaAsset, VideoAsset } from "@/types/common";

/** Media published on https://www.instagram.com/nsjewellersofficial/, shared by the case study and portfolio pages. */

export function nsjPostUrl(code: string): string {
  return `https://www.instagram.com/nsjewellersofficial/p/${code}/`;
}

export const NSJ_SHOWROOM_FILM: VideoAsset = {
  id: "nsj-showroom-film",
  title: "NS Jewellers: Three Years with Bharat Agarwal",
  url: "/videos/nsj/nsj-showroom-film.mp4",
  provider: "mp4",
  poster: {
    src: "/images/cases/nsj-showroom-film-poster.jpg",
    alt: "Bharat Agarwal inside the NS Jewellers showroom",
    width: 1280,
    height: 720,
  },
  duration: "1:15",
  instagramUrl: nsjPostUrl("DhVFOL9jZum"),
};

export const NSJ_RESOLUTION_REEL: VideoAsset = {
  id: "nsj-resolution-reel",
  title: "NS Jewellers: Wear Your Resolution",
  url: "/videos/nsj/nsj-resolution-reel.mp4",
  provider: "mp4",
  poster: {
    src: "/images/cases/nsj-resolution-reel-poster.jpg",
    alt: "Ruby and gold ring framed by a woman's eye in the Wear Your Resolution campaign",
    width: 941,
    height: 1672,
  },
  duration: "0:44",
  instagramUrl: nsjPostUrl("DhN4h_3FSBv"),
};

export const NSJ_TEMPLE_REEL: VideoAsset = {
  id: "nsj-temple-reel",
  title: "NS Jewellers: The Temple Collection",
  url: "/videos/nsj/nsj-temple-reel.mp4",
  provider: "mp4",
  poster: {
    src: "/images/cases/nsj-temple-reel-poster.jpg",
    alt: "Model in gold silk wearing an NS Jewellers temple necklace and rings",
    width: 1080,
    height: 1920,
  },
  duration: "0:23",
  instagramUrl: nsjPostUrl("Dhb28V-DYlx"),
};

function slides(name: string, height: number, alts: string[]): MediaAsset[] {
  return alts.map((alt, idx) => ({
    src: `/images/cases/nsj-posts/${name}-${idx + 1}.jpg`,
    alt,
    width: 1080,
    height,
  }));
}

export const NSJ_KEEP_THE_PROMISE_SLIDES = slides("keep-the-promise", 1350, [
  "Keep the Promise poster with a gold peacock temple necklace by NS Jewellers",
  "Close view of the peacock temple necklace worn with a gold silk drape",
  "Model wearing the peacock temple necklace and jhumka earrings",
  "Portrait of the model in the full NS Jewellers temple set",
]);

export const NSJ_STOP_WAITING_SLIDES = slides("stop-waiting", 1440, [
  "Stop Waiting poster with gold peacock jhumka earrings by NS Jewellers",
  "Model wearing peacock jhumkas with a flower-shaped gold ring",
  "Close view of a peacock jhumka earring and gold ring",
  "Model resting her face on her hand, wearing jhumkas and a temple necklace",
]);

export const NSJ_RESOLUTION_SLIDES = slides("wear-your-resolution", 1440, [
  "Model wearing a broad gold necklace with a pearl drop by NS Jewellers",
  "Hands wearing gold bangles and two statement rings",
  "Gemstone flower bracelet and ruby ring by NS Jewellers",
]);
