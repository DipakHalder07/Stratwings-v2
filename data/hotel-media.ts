import type { VideoAsset } from "@/types/common";

/**
 * Hotel and resort films from https://stratwings.com/hotel-resort-portfolio.html, shown last in the
 * work feeds. They stream from the current stratwings.com, so keep `/assets/video/` online there.
 */
const HOTEL_VIDEO_BASE = "https://www.stratwings.com/assets/video/hotel-resort";

export function isHotelVideo(video: VideoAsset): boolean {
  return video.url.startsWith(HOTEL_VIDEO_BASE) && video.id.startsWith("hotel-");
}

export const HOTEL_VIDEOS: VideoAsset[] = [
  {
    id: "hotel-summit-v1",
    title: "Summit Hotels & Resorts: A Stay in the Hills",
    url: `${HOTEL_VIDEO_BASE}/summit-v1.mp4`,
    provider: "mp4",
    poster: {
      src: "/images/hotels/summit-v1.jpg",
      alt: "Couple arriving at a Summit hotel terrace",
      width: 1920,
      height: 1080,
    },
    duration: "2:59",
  },
  {
    id: "hotel-grand-summit-ad1",
    title: "Grand Summit: Wake Up to the Mountains",
    url: `${HOTEL_VIDEO_BASE}/grand-summit-ad1.mp4`,
    provider: "mp4",
    poster: {
      src: "/images/hotels/grand-summit-ad1.jpg",
      alt: "Guest looking out over the hills from a Grand Summit balcony",
      width: 1920,
      height: 1080,
    },
    duration: "2:12",
  },
  {
    id: "hotel-grand-summit-ad2",
    title: "Grand Summit: A Table with a Story",
    url: `${HOTEL_VIDEO_BASE}/grand-summit-ad2.mp4`,
    provider: "mp4",
    poster: {
      src: "/images/hotels/grand-summit-ad2.jpg",
      alt: "Guest enjoying a meal in the Grand Summit restaurant",
      width: 1920,
      height: 1080,
    },
    duration: "3:05",
  },
  {
    id: "hotel-summit-enigma-reel5",
    title: "Summit Enigma: Taste of the Hills",
    url: `${HOTEL_VIDEO_BASE}/summit-enigma/reel5.mp4`,
    provider: "mp4",
    poster: {
      src: "/images/hotels/summit-enigma-reel5.jpg",
      alt: "Guest eating dinner at Summit Enigma",
      width: 1080,
      height: 1920,
    },
    duration: "0:45",
  },
  {
    id: "hotel-summit-enigma-reel4",
    title: "Summit Enigma: Slow Mornings",
    url: `${HOTEL_VIDEO_BASE}/summit-enigma/reel4.mp4`,
    provider: "mp4",
    poster: {
      src: "/images/hotels/summit-enigma-reel4.jpg",
      alt: "Guest looking out of a window at Summit Enigma",
      width: 1080,
      height: 1920,
    },
    duration: "0:51",
  },
  {
    id: "hotel-summit-enigma-reel3",
    title: "Summit Enigma: A Home on the Hillside",
    url: `${HOTEL_VIDEO_BASE}/summit-enigma/reel3.mp4`,
    provider: "mp4",
    poster: {
      src: "/images/hotels/summit-enigma-reel3.jpg",
      alt: "Summit Enigma hotel building on a green hillside",
      width: 1080,
      height: 1920,
    },
    duration: "0:53",
  },
  {
    id: "hotel-summit-enigma-reel2",
    title: "Summit Enigma: Above the Clouds",
    url: `${HOTEL_VIDEO_BASE}/summit-enigma/reel2.mp4`,
    provider: "mp4",
    poster: {
      src: "/images/hotels/summit-enigma-reel2.jpg",
      alt: "Prayer flags in the mist near Summit Enigma",
      width: 1080,
      height: 1920,
    },
    duration: "1:09",
  },
  {
    id: "hotel-grand-casa-reel4",
    title: "The Grand Casa: Good Morning, Casa",
    url: `${HOTEL_VIDEO_BASE}/grand-casa/reel4.mp4`,
    provider: "mp4",
    poster: {
      src: "/images/hotels/grand-casa-reel4.jpg",
      alt: "Guest in a robe opening the curtains at The Grand Casa",
      width: 720,
      height: 1280,
    },
    duration: "0:13",
  },
  {
    id: "hotel-grand-casa-reel2",
    title: "The Grand Casa: Live Kitchen",
    url: `${HOTEL_VIDEO_BASE}/grand-casa/reel2.mp4`,
    provider: "mp4",
    poster: {
      src: "/images/hotels/grand-casa-reel2.jpg",
      alt: "Guests at the live kitchen counter in The Grand Casa",
      width: 720,
      height: 1280,
    },
    duration: "0:34",
  },
  {
    id: "hotel-grand-casa-reel1",
    title: "The Grand Casa: Made at the Bar",
    url: `${HOTEL_VIDEO_BASE}/grand-casa/reel1.mp4`,
    provider: "mp4",
    poster: {
      src: "/images/hotels/grand-casa-reel1.jpg",
      alt: "Two bartenders pouring drinks at The Grand Casa",
      width: 720,
      height: 1280,
    },
    duration: "0:14",
  },
  {
    id: "hotel-grand-casa-reel3",
    title: "The Grand Casa: Happy Hours",
    url: `${HOTEL_VIDEO_BASE}/grand-casa/reel3.mp4`,
    provider: "mp4",
    poster: {
      src: "/images/hotels/grand-casa-reel3.jpg",
      alt: "Bartender behind the counter at The Grand Casa",
      width: 720,
      height: 1280,
    },
    duration: "0:25",
  },
  {
    id: "hotel-trinity-reel4",
    title: "Trinity Hotel: Inside Kuzina",
    url: `${HOTEL_VIDEO_BASE}/trinity/reel4.mp4`,
    provider: "mp4",
    poster: {
      src: "/images/hotels/trinity-reel4.jpg",
      alt: "Cave-style dining room at the Trinity Hotel restaurant",
      width: 720,
      height: 1280,
    },
    duration: "0:32",
  },
  {
    id: "hotel-trinity-reel2",
    title: "Trinity Hotel: Comfort on a Plate",
    url: `${HOTEL_VIDEO_BASE}/trinity/reel2.mp4`,
    provider: "mp4",
    poster: {
      src: "/images/hotels/trinity-reel2.jpg",
      alt: "Coffee and breakfast plates at Trinity Hotel",
      width: 720,
      height: 1280,
    },
    duration: "0:27",
  },
  {
    id: "hotel-trinity-reel3",
    title: "Trinity Hotel: The Hotel",
    url: `${HOTEL_VIDEO_BASE}/trinity/reel3.mp4`,
    provider: "mp4",
    poster: {
      src: "/images/hotels/trinity-reel3.jpg",
      alt: "Warmly lit lounge at Trinity Hotel",
      width: 720,
      height: 1280,
    },
    duration: "0:22",
  },
  {
    id: "hotel-sagar-group-reel3",
    title: "Istana: See You in the Hills",
    url: `${HOTEL_VIDEO_BASE}/sagar-group/reel3.mp4`,
    provider: "mp4",
    poster: {
      src: "/images/hotels/sagar-group-reel3.jpg",
      alt: "Traveller in a knitted cap smiling during an Istana stay",
      width: 720,
      height: 1280,
    },
    duration: "0:23",
  },
  {
    id: "hotel-sagar-group-reel4",
    title: "Istana: You and a Stay at Istana",
    url: `${HOTEL_VIDEO_BASE}/sagar-group/reel4.mp4`,
    provider: "mp4",
    poster: {
      src: "/images/hotels/sagar-group-reel4.jpg",
      alt: "Chef at the live counter inside Istana",
      width: 720,
      height: 1280,
    },
    duration: "0:16",
  },
  {
    id: "hotel-sagar-group-reel2",
    title: "Istana: A Tour of Istana",
    url: `${HOTEL_VIDEO_BASE}/sagar-group/reel2.mp4`,
    provider: "mp4",
    poster: {
      src: "/images/hotels/sagar-group-reel2.jpg",
      alt: "Chef welcoming guests in the Istana lobby",
      width: 720,
      height: 1280,
    },
    duration: "1:11",
  },
  {
    id: "hotel-sagar-group-reel5",
    title: "Sagar Group of Hotels: Happy New Year",
    url: `${HOTEL_VIDEO_BASE}/sagar-group/reel5.mp4`,
    provider: "mp4",
    poster: {
      src: "/images/hotels/sagar-group-reel5.jpg",
      alt: "Sagar hotel team greeting guests with folded hands",
      width: 720,
      height: 1280,
    },
    duration: "0:42",
  },
];
