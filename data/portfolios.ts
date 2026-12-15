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
    id: "film-shree-shyam-4",
    client: "Shree Shyam Sweets",
    caseStudySlug: "shree-shyam-sweets",
    title: "Signature Festive Hampers Film",
    category: "Festive Commercial · 16:9",
    summary:
      "Warm celebration film showcasing bespoke corporate and family mithai hampers across Siliguri.",
    video: {
      id: "portfolio-shree-shyam-4",
      title: "Signature Festive Hampers Film",
      url: "/videos/shree-shyam/reel-4.mp4",
      provider: "mp4",
      poster: {
        src: "/images/cases/shree-shyam-reel-4.jpg",
        alt: "Shree Shyam Sweets festive film frame",
        width: 1280,
        height: 720,
      },
      duration: "1:06",
    },
  },
  {
    id: "film-shree-shyam-6",
    client: "Shree Shyam Sweets",
    caseStudySlug: "shree-shyam-sweets",
    title: "Royal Celebration Gifting Showcase",
    category: "Brand Showcase · 16:9",
    summary:
      "Extended storytelling cut highlighting hospitality, heritage recipes, and festive counter displays.",
    video: {
      id: "portfolio-shree-shyam-6",
      title: "Royal Celebration Gifting Showcase",
      url: "/videos/shree-shyam/reel-6.mp4",
      provider: "mp4",
      poster: {
        src: "/images/cases/shree-shyam-reel-6.jpg",
        alt: "Shree Shyam Sweets gifting showcase still",
        width: 1276,
        height: 720,
      },
      duration: "1:34",
    },
  },
  {
    id: "film-shree-shyam-7",
    client: "Shree Shyam Sweets",
    caseStudySlug: "shree-shyam-sweets",
    title: "Traditional Craft & Savories Commercial",
    category: "Brand Commercial · 16:9",
    summary:
      "Cinema-grade production capturing signature namkeen preparation, packaging craft, and store experience.",
    video: {
      id: "portfolio-shree-shyam-7",
      title: "Traditional Craft & Savories Commercial",
      url: "/videos/shree-shyam/reel-7.mp4",
      provider: "mp4",
      poster: {
        src: "/images/cases/shree-shyam-reel-7.jpg",
        alt: "Shree Shyam Sweets savories commercial frame",
        width: 1280,
        height: 720,
      },
      duration: "1:20",
    },
  },
  {
    id: "film-cosmos-1",
    client: "Cosmos Global Pre-School",
    caseStudySlug: "cosmos-preschool",
    title: "First Steps & Parent Trust Film",
    category: "Brand Commercial · 16:9",
    summary:
      "Heartfelt first-day gate handoff commercial spotlighting parent trust and joyful early childhood care in Siliguri.",
    video: {
      id: "portfolio-cosmos-1",
      title: "First Steps & Parent Trust Film",
      url: "/videos/cosmos-preschool/film-1.mp4",
      provider: "mp4",
      poster: {
        src: "/images/cases/cosmos-film-1.jpg",
        alt: "Mother holding child's hand at Cosmos Global Pre-School entrance",
        width: 1280,
        height: 720,
      },
      duration: "0:34",
    },
  },
  {
    id: "film-cosmos-2",
    client: "Cosmos Global Pre-School",
    caseStudySlug: "cosmos-preschool",
    title: "Three Siliguri Campuses Tour",
    category: "Campus Launch Film · 16:9",
    summary:
      "Multi-campus showcase connecting Salugara, Salbari, and Punjabi Para learning spaces with aerial Siliguri visuals.",
    video: {
      id: "portfolio-cosmos-2",
      title: "Three Siliguri Campuses Tour",
      url: "/videos/cosmos-preschool/film-2.mp4",
      provider: "mp4",
      poster: {
        src: "/images/cases/cosmos-film-2.jpg",
        alt: "Cosmos Global Pre-School smart classroom learning film still",
        width: 1280,
        height: 720,
      },
      duration: "0:35",
    },
  },
  {
    id: "film-cosmos-3",
    client: "Cosmos Global Pre-School",
    caseStudySlug: "cosmos-preschool",
    title: "Joyful Play & Abacus Learning Film",
    category: "Classroom Story · 16:9",
    summary:
      "Play-based classroom and abacus discovery cut highlighting curiosity, movement, and collaborative joy.",
    video: {
      id: "portfolio-cosmos-3",
      title: "Joyful Play & Abacus Learning Film",
      url: "/videos/cosmos-preschool/film-3.mp4",
      provider: "mp4",
      poster: {
        src: "/images/cases/cosmos-film-3.jpg",
        alt: "Cosmos Global Pre-School students smiling with wooden abacus",
        width: 1276,
        height: 718,
      },
      duration: "0:35",
    },
  },
  {
    id: "film-hashtag-1",
    client: "Hashtag Siliguri",
    caseStudySlug: "hashtag-siliguri",
    title: "We Are Hashtag Lounge Launch Film",
    category: "Brand Commercial · 16:9",
    summary:
      "Moody silhouette-lit backbar transitions and slow-motion craft mixology spotlighting Siliguri's Sevoke Road lounge.",
    video: {
      id: "portfolio-hashtag-1",
      title: "We Are Hashtag Lounge Launch Film",
      url: "/videos/hashtag/film-1.mp4",
      provider: "mp4",
      poster: {
        src: "/images/cases/hashtag-film-1.jpg",
        alt: "Cobalt blue craft cocktail with lemon slice garnish at Hashtag Siliguri",
        width: 1280,
        height: 720,
      },
      duration: "0:28",
    },
  },
  {
    id: "film-hashtag-2",
    client: "Hashtag Siliguri",
    caseStudySlug: "hashtag-siliguri",
    title: "Flambé, Sushi & Craft Mixology Teaser",
    category: "Culinary & Bar Cut · 16:9",
    summary:
      "Dynamic split-screen culinary fire, fresh sushi preparation, pasta twirls, and signature cocktails from Hashtag.",
    video: {
      id: "portfolio-hashtag-2",
      title: "Flambé, Sushi & Craft Mixology Teaser",
      url: "/videos/hashtag/film-2.mp4",
      provider: "mp4",
      poster: {
        src: "/images/cases/hashtag-film-2.jpg",
        alt: "Cranberry apple craft cocktail beside fresh pasta at Hashtag Siliguri",
        width: 1280,
        height: 720,
      },
      duration: "0:14",
    },
  },
  {
    id: "film-bagan-bari-1",
    client: "Bagan Bari",
    caseStudySlug: "bagan-bari",
    title: "Father & Daughter Home Chai Story",
    category: "Brand Commercial · 16:9",
    summary:
      "Heartfelt family storytelling film uniting Marionbarie Single Estate freshness with an everyday father-daughter chai ritual.",
    video: {
      id: "portfolio-bagan-bari-1",
      title: "Father & Daughter Home Chai Story",
      url: "/videos/bagan-bari/film-1.mp4",
      provider: "mp4",
      poster: {
        src: "/images/cases/bagan-bari-film-1.jpg",
        alt: "Bagan Bari Marionbarie Single-Estate, Masala Blend, and Gulabi Chai pouches on table",
        width: 1280,
        height: 720,
      },
      duration: "1:11",
    },
  },
  {
    id: "film-designwale-1",
    client: "Designwale",
    caseStudySlug: "designwale",
    title: "Expert-Led Interior Design Film",
    category: "Brand Commercial · 16:9",
    summary:
      "Relatable homeowner storytelling contrasting contractor confusion with Designwale's finished modern living spaces.",
    video: {
      id: "portfolio-designwale-1",
      title: "Expert-Led Interior Design Film",
      url: "/videos/designwale/film-1.mp4",
      provider: "mp4",
      poster: {
        src: "/images/cases/designwale-film-1.jpg",
        alt: "Completed sunlit living room with sage-green cane sideboard by Designwale",
        width: 1280,
        height: 720,
      },
      duration: "1:12",
    },
  },
  {
    id: "film-designwale-2",
    client: "Designwale",
    caseStudySlug: "designwale",
    title: "Timely Turnkey Delivery Commercial",
    category: "Brand Commercial · 16:9",
    summary:
      "Fast-paced site-delay comedy transitioning into a finished Siliguri dining lounge and fluted TV wall handover.",
    video: {
      id: "portfolio-designwale-2",
      title: "Timely Turnkey Delivery Commercial",
      url: "/videos/designwale/film-2.mp4",
      provider: "mp4",
      poster: {
        src: "/images/cases/designwale-film-2.jpg",
        alt: "Completed contemporary dining lounge and fluted TV wall by Designwale",
        width: 1280,
        height: 720,
      },
      duration: "0:46",
    },
  },
  {
    id: "film-designwale-3",
    client: "Designwale",
    caseStudySlug: "designwale",
    title: "Stress-Free Renovation Story Film",
    category: "Brand Commercial · 16:9",
    summary:
      "Narrative ad spot spotlighting project accountability, transparent budgeting, and calm turnkey execution.",
    video: {
      id: "portfolio-designwale-3",
      title: "Stress-Free Renovation Story Film",
      url: "/videos/designwale/film-3.mp4",
      provider: "mp4",
      poster: {
        src: "/images/cases/designwale-film-3.jpg",
        alt: "Homeowners seated inside unfinished space before turnkey transformation",
        width: 1280,
        height: 720,
      },
      duration: "0:40",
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
    id: "reel-portfolio-cosmos-1",
    title: "Cosmos Preschool: Admissions & Play-Based Learning",
    url: "/videos/cosmos-preschool/reel-1.mp4",
    provider: "mp4",
    poster: {
      src: "/images/cases/cosmos-reel-1.jpg",
      alt: "Cosmos Global Pre-School admissions vertical reel frame",
      width: 720,
      height: 1280,
    },
    duration: "0:47",
  },
  {
    id: "reel-portfolio-cosmos-2",
    title: "Cosmos Preschool: Morning Welcome & Campus Play",
    url: "/videos/cosmos-preschool/reel-2.mp4",
    provider: "mp4",
    poster: {
      src: "/images/cases/cosmos-reel-2.jpg",
      alt: "Cosmos Global Pre-School morning welcome and campus play reel frame",
      width: 720,
      height: 1280,
    },
    duration: "0:37",
  },
  {
    id: "reel-portfolio-hashtag",
    title: "Hashtag Siliguri: The Finest Evenings Begin at Hashtag",
    url: "/videos/hashtag/reel-1.mp4",
    provider: "mp4",
    poster: {
      src: "/images/cases/hashtag-reel-1.jpg",
      alt: "Amber citrus cocktail glowing inside Hashtag Siliguri evening lounge",
      width: 720,
      height: 1280,
    },
    duration: "0:14",
  },
  {
    id: "reel-portfolio-tea-cartel-1",
    title: "The Tea Cartel: Garden Tasting & Family Brew Story",
    url: "/videos/tea-cartel/reel-1.mp4",
    provider: "mp4",
    poster: {
      src: "/images/cases/tea-cartel-reel-1.jpg",
      alt: "Outdoor sunlit garden tasting of The Tea Cartel signature blends",
      width: 720,
      height: 1280,
    },
    duration: "1:00",
  },
  {
    id: "reel-portfolio-tea-cartel-2",
    title: "The Tea Cartel: Blue Pea Green Tea Ritual",
    url: "/videos/tea-cartel/reel-2.mp4",
    provider: "mp4",
    poster: {
      src: "/images/cases/tea-cartel-reel-2.jpg",
      alt: "Blue pea flowers and green tea steeping into double-walled glass mug",
      width: 720,
      height: 1280,
    },
    duration: "0:20",
  },
  {
    id: "reel-portfolio-tea-cartel-3",
    title: "The Tea Cartel: First-Flush Morning Ritual Campaign",
    url: "/videos/tea-cartel/reel-3.mp4",
    provider: "mp4",
    poster: {
      src: "/images/cases/tea-cartel-reel-3.jpg",
      alt: "Morning ritual featuring The Tea Cartel loose-leaf pouch and glass teapot",
      width: 720,
      height: 1280,
    },
    duration: "0:52",
  },
  {
    id: "reel-portfolio-bagan-bari-1",
    title: "Bagan Bari: Street & Home Chai Tasting Voices Reel",
    url: "/videos/bagan-bari/reel-1.mp4",
    provider: "mp4",
    poster: {
      src: "/images/cases/bagan-bari-reel-1.jpg",
      alt: "Bagan Bari Gulabi Chai rose-petal pouch surrounded by customer reviews",
      width: 720,
      height: 1280,
    },
    duration: "1:00",
  },
  {
    id: "reel-portfolio-bagan-bari-2",
    title: "Bagan Bari: Kinetic 'Tea Is Here' Motion Reel",
    url: "/videos/bagan-bari/reel-2.mp4",
    provider: "mp4",
    poster: {
      src: "/images/cases/bagan-bari-reel-2.jpg",
      alt: "Illustrated Bagan Bari comic-strip kinetic Tea Is Here frame",
      width: 720,
      height: 1280,
    },
    duration: "0:30",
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
  {
    id: "bp-cosmos-campus",
    client: "Cosmos Global Pre-School",
    title: "Little Steps To A Bigger World Campaign",
    category: "Editorial Campaigns",
    formatLabel: "Multi-Campus Admission Suite",
    caseStudyHref: "/work/cosmos-preschool",
    instagramUrl: "https://www.instagram.com/cosmospreschool/",
    src: "/images/cases/cosmos-campus-play.jpg",
    alt: "Cosmos Global Pre-School students enjoying outdoor campus play in Siliguri",
    width: 1280,
    height: 720,
  },
  {
    id: "bp-hashtag-mixology",
    client: "Hashtag Siliguri",
    title: "Signature Cocktails & Lounge Evenings Campaign",
    category: "Editorial Campaigns",
    formatLabel: "Mixology & Culinary Visuals",
    caseStudyHref: "/work/hashtag-siliguri",
    src: "/images/cases/hashtag-sushi-cocktail.jpg",
    alt: "Artisan sushi preparation paired with signature mint cocktail at Hashtag Siliguri",
    width: 1280,
    height: 720,
  },
  {
    id: "bp-tea-cartel-ritual",
    client: "The Tea Cartel",
    title: "Single-Estate First Flush & Wellness Teas",
    category: "Editorial Campaigns",
    formatLabel: "Darjeeling D2C Storytelling",
    caseStudyHref: "/work/tea-cartel",
    src: "/images/cases/tea-cartel-brew.jpg",
    alt: "Golden Darjeeling first-flush tea mug overlooking emerald hillside plantation",
    width: 1280,
    height: 720,
  },
  {
    id: "bp-bagan-bari-collection",
    client: "Bagan Bari",
    title: "From Our Bagan To Your Bari Range Showcase",
    category: "Editorial Campaigns",
    formatLabel: "Single-Estate Chai D2C",
    caseStudyHref: "/work/bagan-bari",
    src: "/images/cases/bagan-bari-film-1.jpg",
    alt: "Bagan Bari Marionbarie Single-Estate, Masala Blend, and Gulabi Chai packs",
    width: 1280,
    height: 720,
  },
  {
    id: "bp-designwale-interiors",
    client: "Designwale",
    title: "Turnkey Contemporary Living & Woodwork",
    category: "Editorial Campaigns",
    formatLabel: "Interior Architecture",
    caseStudyHref: "/work/designwale",
    src: "/images/cases/designwale-living.jpg",
    alt: "Warm contemporary Indian living room with fluted oak paneling and sage green cane console",
    width: 1280,
    height: 720,
  },
];

