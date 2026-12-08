import type { VideoAsset } from "@/types/common";

export type WebsiteCategory = "Hospitality" | "Bridal & D2C" | "Nightlife & Events" | "Tech & Platforms";

export interface WebsitePortfolioItem {
  id: string;
  brand: string;
  domain: string;
  title: string;
  category: WebsiteCategory;
  summary: string;
  outcome: string;
  stack: string;
  caseStudyHref?: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

export interface CommercialVideoItem {
  id: string;
  client: string;
  title: string;
  category: string;
  summary: string;
  video: VideoAsset;
}

export type BrandPostFilter = "Social Posts" | "Brand Identity" | "Editorial Campaigns";

export interface BrandPostPortfolioItem {
  id: string;
  client: string;
  title: string;
  category: BrandPostFilter;
  formatLabel: string;
  caseStudyHref?: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const WEBSITE_PORTFOLIO: WebsitePortfolioItem[] = [
  {
    id: "web-grand-casa",
    brand: "The Grand Casa",
    domain: "thegrandcasa.in",
    title: "Luxury Hotel & Direct Suite Booking Flagship",
    category: "Hospitality",
    summary:
      "Fast Next.js showcase engineered to route guests from seasonal campaigns straight into direct WhatsApp suite and banquet reservations.",
    outcome: "+64% direct peak-season bookings",
    stack: "Next.js App Router · Local SEO Schema · WhatsApp Concierge",
    caseStudyHref: "/work/grand-casa",
    image: {
      src: "/images/real/grand-casa-rooftop.jpg",
      alt: "The Grand Casa luxury hotel direct booking website showcase",
      width: 1400,
      height: 934,
    },
  },
  {
    id: "web-anuraaga",
    brand: "Anuraaga Bridal",
    domain: "anuraagacouture.com",
    title: "Heritage Bridal Lookbook & Appointment Funnel",
    category: "Bridal & D2C",
    summary:
      "Editorial digital lookbook crafted around macro zari textures, bridal collection chapters, and instant boutique styling bookings.",
    outcome: "4.6x boutique fitting inquiries",
    stack: "Next.js · Custom Motion · WhatsApp CRM",
    caseStudyHref: "/work/anuraaga",
    image: {
      src: "/images/placeholders/case-anuraaga.jpg",
      alt: "Anuraaga Bridal editorial digital lookbook website",
      width: 1376,
      height: 768,
    },
  },
  {
    id: "web-raag",
    brand: "Raag",
    domain: "raagsiliguri.com",
    title: "After-Dark Experience & VIP Table Reservation Site",
    category: "Nightlife & Events",
    summary:
      "High-contrast hospitality platform featuring weekend artist drops, curated cocktail menus, and tap-to-book lounge tables.",
    outcome: "2M+ campaign reach across 60 days",
    stack: "Next.js · Event Schedule CMS · Meta CAPI",
    caseStudyHref: "/work/raag",
    image: {
      src: "/images/cases/raag-minimal.jpg",
      alt: "Raag cocktail bar and events website showcase",
      width: 1376,
      height: 768,
    },
  },
  {
    id: "web-banyan-bistro",
    brand: "Banyan Bistro",
    domain: "banyanbistro.in",
    title: "Mobile-First Cafe Menu & Table Reservation Hub",
    category: "Nightlife & Events",
    summary:
      "Zero-bloat QR digital menu and brunch table booking experience paired with structured LocalBusiness SEO for South Bangalore discovery.",
    outcome: "3.1x weekend brunch covers",
    stack: "Next.js · Local Maps Schema · Mobile Menu UI",
    caseStudyHref: "/work/banyan-bistro",
    image: {
      src: "/images/placeholders/studio-editorial.jpg",
      alt: "Banyan Bistro editorial digital platform showcase",
      width: 1200,
      height: 896,
    },
  },
  {
    id: "web-kolkata-odyssey",
    brand: "Kolkata Odyssey",
    domain: "kolkataodyssey.in",
    title: "Live Cultural Festival Lineup & Pass Storefront",
    category: "Nightlife & Events",
    summary:
      "Mobile-first event landing architecture with artist spotlights, tiered group passes, and server-side conversion tracking.",
    outcome: "3,200+ passes sold out in 28 days",
    stack: "Next.js · Pass Funnel · Conversion API",
    caseStudyHref: "/work/kolkata-odyssey",
    image: {
      src: "/images/placeholders/case-kolkata-odyssey.jpg",
      alt: "Kolkata Odyssey cultural gathering ticketing site showcase",
      width: 1376,
      height: 768,
    },
  },
  {
    id: "web-zoctor-edtech",
    brand: "Zoctor & Partner Platforms",
    domain: "zoctor.in",
    title: "Product Marketing & Lead Qualification System",
    category: "Tech & Platforms",
    summary:
      "Conversion-focused web architecture uniting modular product walkthroughs, multi-step onboarding forms, and CRM webhooks.",
    outcome: "98 mobile Lighthouse performance",
    stack: "Next.js · TypeScript · Tailwind CSS",
    image: {
      src: "/images/careers/careers-studio-daylight.jpg",
      alt: "Zoctor digital platform web showcase built by Stratwings",
      width: 1376,
      height: 768,
    },
  },
];

export const COMMERCIAL_VIDEOS: CommercialVideoItem[] = [
  {
    id: "film-chalsa-resort",
    client: "Grand Casa & Chalsa Hospitality",
    title: "Hospitality Crafted in North Bengal",
    category: "Brand Commercial Film · 16:9",
    summary:
      "Atmospheric twilight suite and rooftop cinema cut engineered for high-intent resort discovery across East India.",
    video: {
      id: "portfolio-chalsa-film",
      title: "Hospitality Crafted in North Bengal",
      url: "https://www.stratwings.com/assets/video/hotel-resort/chalsa-resort-tvc.mp4",
      provider: "mp4",
      poster: {
        src: "/images/real/grand-casa-lobby.jpg",
        alt: "Grand Casa architectural chandelier lobby film still",
        width: 1400,
        height: 934,
      },
    },
  },
  {
    id: "film-summit-enigma",
    client: "Summit Hotels & Resorts",
    title: "Hilltop Sanctuary Brand Film",
    category: "Property Launch Film · 16:9",
    summary:
      "Misty Himalayan dawn vistas, warm timber interiors, and spatial sound design cut for YouTube and Meta campaign launches.",
    video: {
      id: "portfolio-summit-film",
      title: "Hilltop Sanctuary Brand Film",
      url: "https://www.stratwings.com/assets/video/hotel-resort/summit-enigma/summit-enigma-adfilm.mp4",
      provider: "mp4",
      poster: {
        src: "/images/real/summit-enigma-poster.jpg",
        alt: "Summit Enigma hill resort aerial film still",
        width: 1600,
        height: 900,
      },
    },
  },
  {
    id: "film-istana-spa",
    client: "Istana Resort & Spa",
    title: "On-Location Production & Hospitality Cut",
    category: "Studio Commercial · 16:9",
    summary:
      "Single-day studio crew production uniting architectural framing, dining moments, and relaxed destination storytelling.",
    video: {
      id: "portfolio-istana-film",
      title: "On-Location Production & Hospitality Cut",
      url: "https://www.stratwings.com/assets/video/hotel-resort/istana.mp4",
      provider: "mp4",
      poster: {
        src: "/images/real/grand-casa-rooftop.jpg",
        alt: "Sunlit hospitality terrace production still",
        width: 1400,
        height: 934,
      },
    },
  },
  {
    id: "film-odyssey-aftermovie",
    client: "Kolkata Odyssey",
    title: "Live Open-Stage Campaign Aftermovie",
    category: "Event Documentary · 16:9",
    summary:
      "Fast-turnaround festival recap capturing live crowd energy, backstage soundchecks, and acoustic headline sets.",
    video: {
      id: "portfolio-odyssey-film",
      title: "Live Open-Stage Campaign Aftermovie",
      url: "https://www.stratwings.com/assets/video/hotel-resort/grand-summit-ad1.mp4",
      provider: "mp4",
      poster: {
        src: "/images/placeholders/case-kolkata-odyssey.jpg",
        alt: "Kolkata Odyssey evening stage performance film frame",
        width: 1376,
        height: 768,
      },
    },
  },
];

export const VERTICAL_REELS_PORTFOLIO: VideoAsset[] = [
  {
    id: "reel-portfolio-raag",
    title: "Raag After-Dark Cocktail Reel",
    url: "https://www.stratwings.com/assets/video/Reel-03.mp4",
    provider: "mp4",
    poster: {
      src: "/images/placeholders/reel-hospitality.jpg",
      alt: "Raag signature cocktail pour vertical reel frame",
      width: 768,
      height: 1376,
    },
  },
  {
    id: "reel-portfolio-gc-1",
    title: "Grand Casa Signature Dining Cut",
    url: "https://www.stratwings.com/assets/video/hotel-resort/grand-casa/reel1.mp4",
    provider: "mp4",
    poster: {
      src: "/images/real/grand-casa-reel1.jpg",
      alt: "Grand Casa hospitality signature reel frame",
      width: 720,
      height: 1280,
    },
  },
  {
    id: "reel-portfolio-gc-2",
    title: "Grand Casa Suite Experience",
    url: "https://www.stratwings.com/assets/video/hotel-resort/grand-casa/reel2.mp4",
    provider: "mp4",
    poster: {
      src: "/images/real/grand-casa-reel2.jpg",
      alt: "Grand Casa suite walkthrough vertical reel",
      width: 720,
      height: 1280,
    },
  },
  {
    id: "reel-portfolio-gc-3",
    title: "Grand Casa Rooftop Evenings",
    url: "https://www.stratwings.com/assets/video/hotel-resort/grand-casa/reel3.mp4",
    provider: "mp4",
    poster: {
      src: "/images/real/grand-casa-reel3.jpg",
      alt: "Grand Casa rooftop event reel poster",
      width: 720,
      height: 1280,
    },
  },
  {
    id: "reel-portfolio-anuraaga",
    title: "Anuraaga Handwoven Bridal Film",
    url: "https://www.stratwings.com/assets/video/hotel-resort/sagar-group/reel1.mp4",
    provider: "mp4",
    poster: {
      src: "/images/real/anuraaga-feature.jpg",
      alt: "Anuraaga bridal couture detail reel frame",
      width: 691,
      height: 778,
    },
  },
  {
    id: "reel-portfolio-summit",
    title: "Summit Hills Escape Reel",
    url: "https://www.stratwings.com/assets/video/hotel-resort/summit-enigma/reel1.mp4",
    provider: "mp4",
    poster: {
      src: "/images/real/summit-reel1.jpg",
      alt: "Summit mountain hospitality vertical reel frame",
      width: 1080,
      height: 1920,
    },
  },
  {
    id: "reel-portfolio-trinity",
    title: "Trinity Hotel Evening Lounge Hook",
    url: "https://www.stratwings.com/assets/video/hotel-resort/trinity/reel1.mp4",
    provider: "mp4",
    poster: {
      src: "/images/real/trinity-reel1.jpg",
      alt: "Warm amber lounge showcase vertical reel for Trinity Hotel",
      width: 720,
      height: 1280,
    },
  },
  {
    id: "reel-portfolio-sagar",
    title: "Banyan & Sagar Coastal Brunch Reel",
    url: "https://www.stratwings.com/assets/video/hotel-resort/sagar-group/reel1.mp4",
    provider: "mp4",
    poster: {
      src: "/images/real/sagar-reel1.jpg",
      alt: "Hospitality dining vertical reel showcase",
      width: 720,
      height: 1280,
    },
  },
];

export const BRAND_POST_PORTFOLIO: BrandPostPortfolioItem[] = [
  {
    id: "bp-anuraaga-feature",
    client: "Anuraaga Bridal",
    title: "Handwoven Crimson Bridal Feature Series",
    category: "Editorial Campaigns",
    formatLabel: "Instagram Feed & Carousel",
    caseStudyHref: "/work/anuraaga",
    src: "/images/real/anuraaga-feature.jpg",
    alt: "Anuraaga crimson embroidered bridal campaign creative",
    width: 691,
    height: 778,
  },
  {
    id: "bp-raag-post",
    client: "Raag Siliguri",
    title: "Saturday Night Headliner Drop Artwork",
    category: "Social Posts",
    formatLabel: "Key Visual Poster",
    caseStudyHref: "/work/raag",
    src: "/images/real/raag-post.jpg",
    alt: "Raag weekend music event key visual graphic",
    width: 690,
    height: 485,
  },
  {
    id: "bp-gc-post",
    client: "The Grand Casa",
    title: "Luxury Staycation Suite Invitation",
    category: "Social Posts",
    formatLabel: "Branded Social Post",
    caseStudyHref: "/work/grand-casa",
    src: "/images/real/grand-casa-post.jpg",
    alt: "The Grand Casa hospitality suite Instagram creative",
    width: 691,
    height: 778,
  },
  {
    id: "bp-raag-minimal",
    client: "Raag Craft Cocktails",
    title: "Minimalist Bar Aesthetic Campaign",
    category: "Brand Identity",
    formatLabel: "Art Direction Still Life",
    caseStudyHref: "/work/raag",
    src: "/images/cases/raag-minimal.jpg",
    alt: "Raag crystal cocktail coupe on travertine stone counter",
    width: 1376,
    height: 768,
  },
  {
    id: "bp-anuraaga-courtyard",
    client: "Anuraaga Couture",
    title: "Sandstone Courtyard Winter Lookbook",
    category: "Editorial Campaigns",
    formatLabel: "Campaign Lookbook",
    caseStudyHref: "/work/anuraaga",
    src: "/images/placeholders/case-anuraaga.jpg",
    alt: "Bridal couture lookbook shot in golden-hour courtyard",
    width: 1376,
    height: 768,
  },
  {
    id: "bp-gc-lobby",
    client: "The Grand Casa",
    title: "Architectural Lobby Visual Suite",
    category: "Brand Identity",
    formatLabel: "Hospitality Identity Stills",
    caseStudyHref: "/work/grand-casa",
    src: "/images/real/grand-casa-lobby.jpg",
    alt: "Grand Casa chandelier marble lobby campaign photograph",
    width: 1400,
    height: 934,
  },
  {
    id: "bp-kolkata-odyssey",
    client: "Kolkata Odyssey",
    title: "Open Stage Lineup Reveal Poster System",
    category: "Social Posts",
    formatLabel: "Event Carousel Series",
    caseStudyHref: "/work/kolkata-odyssey",
    src: "/images/placeholders/case-kolkata-odyssey.jpg",
    alt: "Kolkata Odyssey festival lineup social campaign",
    width: 1376,
    height: 768,
  },
  {
    id: "bp-banyan-system",
    client: "Banyan Bistro",
    title: "Menu System & Editorial Print Direction",
    category: "Brand Identity",
    formatLabel: "Identity & Swatches",
    caseStudyHref: "/work/banyan-bistro",
    src: "/images/placeholders/studio-editorial.jpg",
    alt: "Banyan Bistro print swatches and lookbook identity books",
    width: 1200,
    height: 896,
  },
  {
    id: "bp-gc-rooftop",
    client: "The Grand Casa",
    title: "Rooftop Banquet & Lounge Campaign",
    category: "Editorial Campaigns",
    formatLabel: "Architectural Property Stills",
    caseStudyHref: "/work/grand-casa",
    src: "/images/real/grand-casa-rooftop.jpg",
    alt: "Grand Casa sunlit open-air rooftop banquet showcase",
    width: 1400,
    height: 934,
  },
];

