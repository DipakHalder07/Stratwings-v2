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
  caseStudySlug?: string;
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
  instagramUrl?: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export type InstagramCampaignCategory =
  | "CGI & VFX"
  | "Retail & FMCG"
  | "Hospitality & F&B"
  | "Events & Sports"
  | "Fashion & Tech";

export interface InstagramCampaignItem {
  id: string;
  brand: string;
  handle: string;
  title: string;
  category: InstagramCampaignCategory;
  metric: string;
  summary: string;
  instagramUrl: string;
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
      "Zero-bloat QR digital menu and brunch table booking experience paired with structured LocalBusiness SEO for Siliguri local discovery.",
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
    id: "film-shree-shyam-1",
    client: "Shree Shyam Sweets",
    caseStudySlug: "shree-shyam-sweets",
    title: "Heritage Mithai Brand Commercial",
    category: "Brand Commercial · 16:9",
    summary:
      "Warm storytelling commercial spotlighting handcrafted festive sweets and family celebration traditions.",
    video: {
      id: "portfolio-shree-shyam-1",
      title: "Heritage Mithai Brand Commercial",
      url: "/videos/shree-shyam/reel-1.mp4",
      provider: "mp4",
      poster: {
        src: "/images/cases/shree-shyam-reel-1.jpg",
        alt: "Shree Shyam Sweets brand commercial frame",
        width: 1280,
        height: 720,
      },
      duration: "0:59",
    },
  },
  {
    id: "film-shree-shyam-2",
    client: "Shree Shyam Sweets",
    caseStudySlug: "shree-shyam-sweets",
    title: "Kitchen Craft & Festive Gifting",
    category: "Brand Film · 16:9",
    summary:
      "Close-up artisan sweet making and luxury festive hamper film produced in Siliguri.",
    video: {
      id: "portfolio-shree-shyam-2",
      title: "Kitchen Craft & Festive Gifting",
      url: "/videos/shree-shyam/reel-2.mp4",
      provider: "mp4",
      poster: {
        src: "/images/cases/shree-shyam-reel-2.jpg",
        alt: "Shree Shyam Sweets kitchen craft film still",
        width: 1280,
        height: 720,
      },
      duration: "0:48",
    },
  },
  {
    id: "film-nouri-launch",
    client: "Nouri Restaurant",
    caseStudySlug: "nouri",
    title: "Something Fresh Finds You in Siliguri",
    category: "Brand Launch Film · 16:9",
    summary:
      "Hyper-local Siliguri launch commercial blending everyday commuter moments, CGI leaf transitions, and Nouri's warm flagship storefront reveal.",
    video: {
      id: "portfolio-nouri-film",
      title: "Nouri Launch Film: Something Fresh Finds You in Siliguri",
      url: "/videos/nouri/nouri-brand-film.mp4",
      provider: "mp4",
      poster: {
        src: "/images/cases/nouri-still-2.jpg",
        alt: "Nouri Restaurant Siliguri storefront launch commercial frame",
        width: 1920,
        height: 1080,
      },
    },
  },
  {
    id: "film-chalsa-resort",
    client: "Grand Casa & Chalsa Hospitality",
    caseStudySlug: "grand-casa",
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
      instagramUrl: "https://www.instagram.com/stratwings/reel/DWdgtcpCEqQ/",
    },
  },
  {
    id: "film-odyssey-aftermovie",
    client: "Kolkata Odyssey (B Praak Live)",
    caseStudySlug: "kolkata-odyssey",
    title: "Live Open-Stage Campaign Aftermovie",
    category: "Event Documentary · 16:9",
    summary:
      "Fast-turnaround festival recap capturing live crowd energy at PC Chandra Gardens, backstage soundchecks, and headline sets.",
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
      instagramUrl: "https://www.instagram.com/kolkataodyssey/reel/DEM9v2Sz2Lw/",
    },
  },
];

export const VERTICAL_REELS_PORTFOLIO: VideoAsset[] = [
  {
    id: "reel-portfolio-nsj",
    title: "NS Jewellers: Timeless Bridal Heritage Film",
    url: "/videos/nsj/nsj-brand-film.mp4",
    provider: "mp4",
    poster: {
      src: "/images/cases/nsj-film-poster.jpg",
      alt: "NS Jewellers 9:16 vertical bridal campaign film frame",
      width: 1080,
      height: 1920,
    },
    duration: "1:28",
  },
  {
    id: "reel-portfolio-shree-shyam-3",
    title: "Shree Shyam Sweets: Handcrafted Festive Mithai",
    url: "/videos/shree-shyam/reel-3.mp4",
    provider: "mp4",
    poster: {
      src: "/images/cases/shree-shyam-reel-3.jpg",
      alt: "Shree Shyam Sweets vertical festive mithai reel frame",
      width: 720,
      height: 1280,
    },
    duration: "0:33",
  },
  {
    id: "reel-portfolio-shree-shyam-5",
    title: "Shree Shyam Sweets: Signature Savories Story",
    url: "/videos/shree-shyam/reel-5.mp4",
    provider: "mp4",
    poster: {
      src: "/images/cases/shree-shyam-reel-5.jpg",
      alt: "Shree Shyam Sweets vertical gifting story frame",
      width: 720,
      height: 1280,
    },
    duration: "0:40",
  },
  {
    id: "reel-portfolio-nouri",
    title: "Nouri: Don't Let It Take The Joy Of Eating!",
    url: "/videos/nouri/nouri-man-to-boy-reel.mp4",
    provider: "mp4",
    poster: {
      src: "/images/cases/nouri-reel-poster.jpg",
      alt: "Nouri Joy Of Eating vertical restaurant reel frame",
      width: 1080,
      height: 1920,
    },
  },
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
    id: "bp-nouri-identity",
    client: "Nouri Restaurant",
    title: "Fresh Brand Identity & Storefront System",
    category: "Brand Identity",
    formatLabel: "Wordmark, Signage & Campaign",
    caseStudyHref: "/work/nouri",
    src: "/images/cases/nouri-cover.jpg",
    alt: "Nouri Restaurant Siliguri brand identity and storefront showcase",
    width: 1024,
    height: 576,
  },
  {
    id: "bp-anuraaga-feature",
    client: "Anuraaga Bridal",
    title: "Handwoven Crimson Bridal Feature Series",
    category: "Editorial Campaigns",
    formatLabel: "Instagram Feed & Carousel",
    caseStudyHref: "/work/anuraaga",
    instagramUrl: "https://www.instagram.com/stratwings/p/C5QvpwbhYVZ/",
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
    instagramUrl: "https://www.instagram.com/raaagsiliguri/reel/DDL6ky3Cekd/",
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
    instagramUrl: "https://www.instagram.com/thegrandcasahotel/reel/DC6SdMesyBF/",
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
    instagramUrl: "https://www.instagram.com/kolkataodyssey/reel/DDcDhYVzWPV/",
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
    instagramUrl: "https://www.instagram.com/thegrandcasahotel/reel/DCQ0A5BNT3g/",
    src: "/images/real/grand-casa-rooftop.jpg",
    alt: "Grand Casa sunlit open-air rooftop banquet showcase",
    width: 1400,
    height: 934,
  },
];

export const INSTAGRAM_CAMPAIGN_HIGHLIGHTS: InstagramCampaignItem[] = [
  {
    id: "ig-sushil-toys-cgi",
    brand: "Sushil Toys",
    handle: "@sushiltoys_",
    title: "3D CGI Portal Ad Film",
    category: "CGI & VFX",
    metric: "332K views",
    summary:
      "Playful 3D CGI portal reveal bringing childhood imagination to life for Siliguri's flagship toy destination.",
    instagramUrl: "https://www.instagram.com/sushiltoys_/reel/DR9XwZCkXVv/",
  },
  {
    id: "ig-relay-automation",
    brand: "Relay Automation",
    handle: "@relay_automation",
    title: "Sonos 5.1 Wireless Audio Film",
    category: "Retail & FMCG",
    metric: "114K views",
    summary:
      "Architectural smart-home reel spotlighting spatial Sonos wireless sound and connected living.",
    instagramUrl: "https://www.instagram.com/relay_automation/reel/DUFWI9Ok1M_/",
  },
  {
    id: "ig-raaag-cgi",
    brand: "Raaag Siliguri",
    handle: "@raaagsiliguri",
    title: "Bollywood Night 3D CGI Sky Banner",
    category: "CGI & VFX",
    metric: "87.3K views",
    summary:
      "Mixed-reality CGI hot-air balloons and city billboard reveal driving sold-out Saturday lounge tables.",
    instagramUrl: "https://www.instagram.com/raaagsiliguri/reel/C-7JtlSg_Bz/",
  },
  {
    id: "ig-sunburn-reload",
    brand: "Sunburn Reload Siliguri",
    handle: "@east_unfiltered",
    title: "Citywide Festival CGI Countdown",
    category: "CGI & VFX",
    metric: "64.6K views",
    summary:
      "Giant CGI festival banner reveal over Siliguri driving pre-event pass bookings at Utssav Resorts.",
    instagramUrl: "https://www.instagram.com/east_unfiltered/reel/DB9YOAQhaaf/",
  },
  {
    id: "ig-green-kavach",
    brand: "Green Kavach",
    handle: "@green_kavach",
    title: "Mayfair Majestic Founder Feature",
    category: "Retail & FMCG",
    metric: "36.2K views",
    summary:
      "Founder-led architectural showcase of rust-proof PPGI door and window frames at Mayfair Majestic.",
    instagramUrl: "https://www.instagram.com/green_kavach/reel/DCiphCVh1Dy/",
  },
  {
    id: "ig-specsbunker-diwali",
    brand: "SpecsBunker",
    handle: "@specsbunker",
    title: "Diwali Emotional Brand Ad Film",
    category: "Retail & FMCG",
    metric: "35.3K views",
    summary:
      "Warm Diwali storytelling film crafted for SpecsBunker's retail stores across Siliguri and India.",
    instagramUrl: "https://www.instagram.com/specsbunker/reel/DP8KRLokuBs/",
  },
  {
    id: "ig-tanishq-matigara",
    brand: "Tanishq Matigara",
    handle: "@tanishq_burdwanroad_matigara",
    title: "Siliguri Flagship Showroom Launch",
    category: "Retail & FMCG",
    metric: "Store Launch",
    summary:
      "Golden-hour architectural exterior and wedding-season showroom launch film for Tanishq Matigara.",
    instagramUrl: "https://www.instagram.com/tanishq_burdwanroad_matigara/reel/DfchVPkM15t/",
  },
  {
    id: "ig-shree-shyam-sweets",
    brand: "Shree Shyam Sweets",
    handle: "@shreeshyamsweets.in",
    title: "Diwali Gifting & Curated Hampers Film",
    category: "Hospitality & F&B",
    metric: "25.1K+ Series",
    summary:
      "Festive gifting, crunchy snacks, and studio-visit Reels series built for high seasonal footfall.",
    instagramUrl: "https://www.instagram.com/shreeshyamsweets.in/reel/DfPo3V9C9gb/",
  },
  {
    id: "ig-grand-casa-christmas",
    brand: "The Grand Casa",
    handle: "@thegrandcasahotel",
    title: "Casa Christmas Market Campaign",
    category: "Hospitality & F&B",
    metric: "23K views",
    summary:
      "Multi-reel countdown and festive carnival film driving peak-season banquet and suite inquiries.",
    instagramUrl: "https://www.instagram.com/thegrandcasahotel/reel/DD3tr-4Nv--/",
  },
  {
    id: "ig-vedas-qawwali",
    brand: "Veda's Events",
    handle: "@vedaseventslg",
    title: "Sagar Wali Qawwali Cinematic Recap",
    category: "Events & Sports",
    metric: "21.4K views",
    summary:
      "Teaser campaign, influencer rollout, and concert recap film at The Cindrella Hotel, Siliguri.",
    instagramUrl: "https://www.instagram.com/vedaseventslg/reel/DEHGjiVIK0Q/",
  },
  {
    id: "ig-specsbunker-meta",
    brand: "SpecsBunker × Ray-Ban Meta",
    handle: "@specsbunker",
    title: "Smart Glasses Product Launch Reel",
    category: "Retail & FMCG",
    metric: "17.2K views",
    summary:
      "Crisp studio product motion reel introducing Ray-Ban Meta smart eyewear to SpecsBunker stores.",
    instagramUrl: "https://www.instagram.com/specsbunker/reel/DKj1mrpPil9/",
  },
  {
    id: "ig-spl-cricket",
    brand: "Siliguri Premier League",
    handle: "@siliguripremierleague",
    title: "VFX Motion-Tracked Cricket Promo",
    category: "Events & Sports",
    metric: "13.2K views",
    summary:
      "Fast-cut turf cricket VFX reel and registration push driving 100+ team signups across Siliguri.",
    instagramUrl: "https://www.instagram.com/siliguripremierleague/reel/DHdczVzhruO/",
  },
  {
    id: "ig-kari-leaf-cgi",
    brand: "Kari Leaf Siliguri",
    handle: "@karileaf_slg",
    title: "CGI Storefront & Kitchen Reels",
    category: "CGI & VFX",
    metric: "13.1K views",
    summary:
      "Mixed-reality storefront hologram CGI and witty behind-the-scenes staff reels for SF Road's South Indian spot.",
    instagramUrl: "https://www.instagram.com/karileaf_slg/reel/DGzpTmNM0TH/",
  },
  {
    id: "ig-kolkata-odyssey",
    brand: "Kolkata Odyssey",
    handle: "@kolkataodyssey",
    title: "B Praak Live Concert Aftermovie",
    category: "Events & Sports",
    metric: "6,000+ Crowd",
    summary:
      "Full countdown suite and live aftermovie for B Praak Live at PC Chandra Gardens, Kolkata.",
    instagramUrl: "https://www.instagram.com/kolkataodyssey/reel/DEM9v2Sz2Lw/",
  },
  {
    id: "ig-nidhi-tea",
    brand: "Nidhi Tea",
    handle: "@nidhitea.siliguri",
    title: "Shakti'r Golpo Durga Puja Film",
    category: "Retail & FMCG",
    metric: "Pujo Campaign",
    summary:
      "Emotion-led Bengali Durga Puja brand film celebrating everyday resilience and festive warmth.",
    instagramUrl: "https://www.instagram.com/nidhitea.siliguri/reel/DehTh09jSuZ/",
  },
  {
    id: "ig-istana-resort",
    brand: "Istana Resort & Spa",
    handle: "@stratwings",
    title: "To Breathe Hilltop Wellness Cut",
    category: "Hospitality & F&B",
    metric: "Brand Film",
    summary:
      "Sensory spa and hillside resort hospitality film crafted on location for Istana by Sagar.",
    instagramUrl: "https://www.instagram.com/stratwings/reel/DWdgtcpCEqQ/",
  },
  {
    id: "ig-cp-real-estate",
    brand: "CP Real Estate",
    handle: "@cprealestate.in",
    title: "CP Greens Luxury Residences Reel",
    category: "Retail & FMCG",
    metric: "84% Sold",
    summary:
      "Ready-to-move 3 & 4 BHK architectural walkthrough campaign on Sevoke Road, Siliguri.",
    instagramUrl: "https://www.instagram.com/cprealestate.in/reel/Darja__iprP/",
  },
  {
    id: "ig-tiffins-by-sagar",
    brand: "Tiffins by Sagar",
    handle: "@tiffins.by.sagar",
    title: "Taste Like Home & Freedom Run 2026",
    category: "Hospitality & F&B",
    metric: "Brand & Event",
    summary:
      "Emotional homestyle-meals commercial and citywide Freedom Run 2026 partner aftermovie.",
    instagramUrl: "https://www.instagram.com/shoaib_nawab09/reel/DRGrBeGiHXr/",
  },
  {
    id: "ig-anuraaga-bridal",
    brand: "Anuraaga Bridal",
    handle: "@anuraaga._",
    title: "Designer Bridal & Mehndi Showcase",
    category: "Fashion & Tech",
    metric: "Couture Reels",
    summary:
      "Handcrafted bridal and bridesmaid couture reels by Purnima J Agarwal driving studio appointments.",
    instagramUrl: "https://www.instagram.com/anuraaga._/reel/C0wsgIIMOAi/",
  },
  {
    id: "ig-alphabots-fintech",
    brand: "Alphabots",
    handle: "@alphabots.in",
    title: "Algorithmic Trading Product Explainer",
    category: "Fashion & Tech",
    metric: "Fintech Reel",
    summary:
      "Crisp motion explainer positioning Alphabots for modern automated trading audiences.",
    instagramUrl: "https://www.instagram.com/alphabots.in/reel/C3iFStDxEw8/",
  },
];

