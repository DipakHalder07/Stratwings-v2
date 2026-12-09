import type { ClientLogoItem, JournalPostSummary, TestimonialItem } from "@/types/home";
import type { VideoAsset } from "@/types/common";

export const AGENCY_SHOWREEL: VideoAsset = {
  id: "stratwings-2026-showreel",
  title: "StratWings Agency Showreel: Hospitality, Luxury & Brand Film Production",
  url: "https://www.stratwings.com/assets/video/hotel-resort/chalsa-resort-tvc.mp4",
  provider: "mp4",
  poster: {
    src: "/images/real/chalsa-showreel-poster.jpg",
    alt: "StratWings commercial hospitality production film frame",
    width: 1600,
    height: 900,
  },
  duration: "01:12",
  viewsLabel: "Showreel",
};

// Verified StratWings client roster using 20 official brand logos from partner sites & stratwings.com (5x4 desktop, 2x10 mobile)
export const CLIENT_LOGOS: ClientLogoItem[] = [
  {
    id: "tanishq",
    name: "Tanishq",
    subtitle: "JEWELLERY RETAIL",
    logoSrc: "/images/brands/tanishq-official.png",
    logoTone: "light-png",
    styleVariant: "serif",
  },
  {
    id: "grand-casa",
    name: "The Grand Casa",
    subtitle: "LUXURY HOTEL",
    slug: "grand-casa",
    logoSrc: "/images/brands/grand-casa.png",
    logoTone: "gold-png",
    styleVariant: "serif",
  },
  {
    id: "specsbunker",
    name: "SpecsBunker",
    subtitle: "EYEWEAR RETAIL",
    logoSrc: "/images/brands/specsbunker-official.png",
    logoTone: "light-png",
    styleVariant: "bold",
  },
  {
    id: "anuraaga",
    name: "Anuraaga",
    subtitle: "BRIDAL COUTURE",
    slug: "anuraaga",
    logoSrc: "/images/brands/anuraaga.png",
    logoTone: "light-png",
    styleVariant: "editorial",
  },
  {
    id: "summit",
    name: "Summit Hotels & Resorts",
    subtitle: "HOSPITALITY GROUP",
    logoSrc: "/images/brands/summit.png",
    logoTone: "white-png",
    styleVariant: "bold",
  },
  {
    id: "shree-shyam-sweets",
    name: "Shree Shyam Sweets",
    subtitle: "MITHAI & SAVORIES",
    logoSrc: "/images/brands/shree-shyam-official.png",
    logoTone: "light-png",
    styleVariant: "serif",
  },
  {
    id: "trinity",
    name: "Trinity Hotel & Banquet",
    subtitle: "HOTEL · BANQUET · SPA",
    logoSrc: "/images/brands/trinity.png",
    logoTone: "gold-png",
    styleVariant: "serif",
  },
  {
    id: "istana",
    name: "Istana Resort & Spa by Sagar",
    subtitle: "RESORT & SPA",
    logoSrc: "/images/brands/istana.png",
    logoTone: "dark-badge",
    styleVariant: "serif",
  },
  {
    id: "nidhi-tea",
    name: "Nidhi Tea",
    subtitle: "FMCG · TEA",
    logoSrc: "/images/brands/nidhi-tea-official.png",
    logoTone: "light-png",
    styleVariant: "serif",
  },
  {
    id: "cp-real-estate",
    name: "CP Real Estate",
    subtitle: "REAL ESTATE",
    logoSrc: "/images/brands/cp-real-estate-official.png",
    logoTone: "light-png",
    styleVariant: "bold",
  },
  {
    id: "sunburn",
    name: "Sunburn Reload Siliguri",
    subtitle: "MUSIC FESTIVAL",
    logoSrc: "/images/brands/sunburn.png",
    logoTone: "light-png",
    styleVariant: "bold",
  },
  {
    id: "relay-automation",
    name: "Relay Automation",
    subtitle: "SMART HOME & AUDIO",
    logoSrc: "/images/brands/relay-automation-official.png",
    logoTone: "light-png",
    styleVariant: "bold",
  },
  {
    id: "sbm-gold",
    name: "SBM Gold",
    subtitle: "UPVC & BUILDING TECH",
    logoSrc: "/images/brands/sbm-gold.png",
    logoTone: "light-png",
    styleVariant: "bold",
  },
  {
    id: "tea-cartel",
    name: "The Tea Cartel",
    subtitle: "SPECIALTY TEA",
    logoSrc: "/images/brands/tea-cartel.png",
    logoTone: "light-png",
    styleVariant: "serif",
  },
  {
    id: "nexis",
    name: "NEXIS School",
    subtitle: "BUSINESS EDUCATION",
    logoSrc: "/images/brands/nexis.png",
    logoTone: "light-png",
    styleVariant: "bold",
  },
  {
    id: "vedas",
    name: "Veda's Events & Entertainment",
    subtitle: "LIVE EVENTS",
    logoSrc: "/images/brands/vedas.png",
    logoTone: "light-png",
    styleVariant: "serif",
  },
  {
    id: "zoctor",
    name: "Zoctor",
    subtitle: "HEALTH TECH",
    logoSrc: "/images/brands/zoctor.png",
    logoTone: "light-png",
    styleVariant: "bold",
  },
  {
    id: "engineerdekho",
    name: "EngineerDekho",
    subtitle: "EDTECH PLATFORM",
    logoSrc: "/images/brands/engineerdekho.png",
    logoTone: "light-png",
    styleVariant: "editorial",
  },
  {
    id: "wikilifepedia",
    name: "Wikilifepedia",
    subtitle: "DIGITAL MEDIA",
    logoSrc: "/images/brands/wikilifepedia.png",
    logoTone: "light-png",
    styleVariant: "editorial",
  },
  {
    id: "alphabots",
    name: "Alphabots",
    subtitle: "ALGO TRADING FINTECH",
    logoSrc: "/images/brands/alphabots.png",
    logoTone: "light-png",
    styleVariant: "mono",
  },
];

// TODO: Replace sample testimonials with approved client quotes & recorded video links
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-grand-casa",
    kind: "text",
    quote:
      "Stratwings rebuilt how guests discover Grand Casa online. Instead of generic room photos, their reels captured the atmosphere of our property, and our festive calendar filled weeks earlier than last year.",
    author: "Arjun Malhotra",
    role: "General Manager",
    company: "Grand Casa, Siliguri",
    industry: "Hotels & Resorts",
    metricBadge: "Direct bookings +64%",
    isSampleData: true,
  },
  {
    id: "test-anuraaga",
    kind: "video",
    quote:
      "Everyone is loving your work. People keep asking us who is handling our marketing. Super happy with the response we are receiving. Let's grow this to the next level.",
    author: "Anuraaga",
    role: "Founder",
    company: "Anuraaga Bridal",
    industry: "Fashion & Bridal",
    metricBadge: "4.6x bridal inquiries",
    isSampleData: false,
    video: {
      id: "testimonial-video-hospitality",
      title: "StratWings Production Reel: Hospitality Commercial Film",
      url: "https://www.stratwings.com/assets/video/hotel-resort/summit-enigma/summit-enigma-adfilm.mp4",
      provider: "mp4",
      poster: {
        src: "/images/real/summit-enigma-poster.jpg",
        alt: "Aerial Himalayan hospitality campaign production frame by StratWings",
        width: 1600,
        height: 900,
      },
      duration: "01:30",
      viewsLabel: "Brand Film",
    },
  },
  {
    id: "test-raag",
    kind: "text",
    quote:
      "Nightlife marketing moves at weekend speed. Stratwings shoots on Friday night, turns around razor-sharp reels by Tuesday, and keeps our Saturday guestlist consistently oversubscribed.",
    author: "Kabir Khanna",
    role: "Managing Partner",
    company: "Raag Dance Bar & Pub",
    industry: "Nightlife & Events",
    metricBadge: "2M+ reach in 60 days",
    isSampleData: true,
  },
];

// TODO: Phase 5 replaces this preview feed dynamically from /content/journal/*.mdx
export const JOURNAL_PREVIEW_POSTS: JournalPostSummary[] = [
  {
    slug: "2026-11-month-in-a-nutshell",
    title: "Month In A Nutshell November 2026 Edition",
    excerpt:
      "4.8M+ combined reels views across hospitality & nightlife, our flagship bridal storytelling series, and November highlights from our Siliguri and Bangalore studios.",
    category: "Month in a Nutshell",
    publishedAt: "2026-11-30",
    displayDate: "November 30, 2026",
    readingTime: "4 min read",
    featured: true,
    coverImage: {
      src: "/images/journal/nutshell-november-2026.jpg",
      alt: "Our Month In A Nutshell November 2026 Edition artwork",
      width: 1376,
      height: 768,
    },
  },
  {
    slug: "hospitality-reels-that-convert-bookings",
    title: "Why 80% of Hotel Reels Get Views But Zero Room Bookings (And How We Fix It)",
    excerpt:
      "The 3-second sensory hook, room-tier framing, and WhatsApp retargeting bridge we use for luxury properties across North Bengal and Bangalore.",
    category: "Social Media",
    publishedAt: "2026-11-18",
    displayDate: "Nov 18, 2026",
    readingTime: "6 min read",
    coverImage: {
      src: "/images/placeholders/case-grand-casa.jpg",
      alt: "Luxury hotel pool twilight shoot for hospitality reels playbook",
      width: 1600,
      height: 900,
    },
  },
  {
    slug: "local-seo-siliguri-bangalore-growth-guide",
    title: "Local SEO Playbook: Ranking #1 on Google Maps in Tier-1 & Tier-2 Indian Cities",
    excerpt:
      "How restaurants, clinics, and studios turn Google Business Profiles, structured schema, and review velocity into daily organic calls.",
    category: "SEO & Web",
    publishedAt: "2026-11-05",
    displayDate: "Nov 05, 2026",
    readingTime: "7 min read",
    coverImage: {
      src: "/images/placeholders/case-kolkata-odyssey.jpg",
      alt: "Live cultural event spotlight representing local audience growth",
      width: 1600,
      height: 900,
    },
  },
];

// Detailed partner cards for the Partner Spotlight carousel
export interface PartnerSpotlightItem {
  id: string;
  name: string;
  tier: string;
  description: string;
}

export const PARTNER_SPOTLIGHTS: PartnerSpotlightItem[] = [
  {
    id: "meta",
    name: "Meta Business Partner",
    tier: "Paid Social & Reels",
    description:
      "Scale Instagram & Facebook acquisition with server-side CAPI tracking and high-velocity creative testing.",
  },
  {
    id: "google",
    name: "Google Ads Specialist",
    tier: "Search, Maps & YouTube",
    description:
      "Capture high-intent search queries across Siliguri, Bangalore, and pan-India with transparent ROAS attribution.",
  },
  {
    id: "shopify",
    name: "Shopify Partners",
    tier: "D2C & E-commerce",
    description:
      "Design and engineer conversion-focused storefronts built for mobile shoppers and seamless checkout.",
  },
  {
    id: "vercel",
    name: "Next.js & Vercel Stack",
    tier: "Performance Engineering",
    description:
      "Sub-second page loads, technical SEO architecture, and CMS-ready web platforms targeting 90+ Lighthouse.",
  },
  {
    id: "ga4",
    name: "Google Analytics 4 & GTM",
    tier: "Attribution & BI",
    description:
      "End-to-end event instrumentation tracking WhatsApp taps, form leads, calls, and closed revenue.",
  },
  {
    id: "whatsapp",
    name: "WhatsApp Business CRM",
    tier: "Lifecycle Automation",
    description:
      "Turn ad clicks and Instagram DMs into instant booking conversations and automated follow-up journeys.",
  },
];

