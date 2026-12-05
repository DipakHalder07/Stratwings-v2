import type { ClientLogoItem, JournalPostSummary, TestimonialItem } from "@/types/home";
import type { VideoAsset } from "@/types/common";

export const AGENCY_SHOWREEL: VideoAsset = {
  id: "stratwings-2026-showreel",
  title: "StratWings Agency Showreel — Hospitality, Luxury & Brand Film Production",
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

// Client roster featuring verified StratWings engagements & seeded showcase partners
export const CLIENT_LOGOS: ClientLogoItem[] = [
  { id: "grand-casa", name: "GRAND CASA", subtitle: "LUXURY HOTEL", slug: "grand-casa", styleVariant: "serif" },
  { id: "anuraaga", name: "Anuraaga", subtitle: "BRIDAL COUTURE", slug: "anuraaga", styleVariant: "editorial" },
  { id: "raag", name: "RAAG", subtitle: "DANCE BAR & PUB", slug: "raag", styleVariant: "bold" },
  { id: "kolkata-odyssey", name: "KOLKATA ODYSSEY", subtitle: "LIVE CULTURE", slug: "kolkata-odyssey", styleVariant: "mono" },
  { id: "banyan-bistro", name: "Banyan Bistro", subtitle: "ARTISAN KITCHEN", slug: "banyan-bistro", styleVariant: "serif" },
  { id: "trinity", name: "TRINITY", subtitle: "HOTEL & BANQUET", styleVariant: "serif" },
  { id: "summit-enigma", name: "SUMMIT ENIGMA", subtitle: "MOUNTAIN RESORT", styleVariant: "bold" },
  { id: "chalsa-resort", name: "CHALSA", subtitle: "TEA & RESORT", slug: "grand-casa", styleVariant: "editorial" },
  { id: "sagar-group", name: "SAGAR GROUP", subtitle: "HOSPITALITY", styleVariant: "bold" },
  { id: "zoctor", name: "ZOCTOR", subtitle: "HEALTH TECH", styleVariant: "bold" },
  { id: "engineerdekho", name: "EngineerDekho", subtitle: "EDTECH PLATFORM", styleVariant: "editorial" },
  { id: "vedas", name: "VEDA'S EVENTS", subtitle: "ENTERTAINMENT", styleVariant: "serif" },
  { id: "wikilifepedia", name: "Wikilifepedia", subtitle: "DIGITAL MEDIA", styleVariant: "editorial" },
  { id: "alphabots", name: "ALPHABOTS", subtitle: "AUTOMATION TECH", styleVariant: "mono" },
  { id: "grand-summit", name: "GRAND SUMMIT", subtitle: "HILLS HOSPITALITY", styleVariant: "bold" },
];

// TODO: Replace sample testimonials with approved client quotes & recorded video links
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-grand-casa",
    kind: "text",
    quote:
      "Stratwings rebuilt how guests discover Grand Casa online. Instead of generic room photos, their reels captured the atmosphere of our property—and our festive calendar filled weeks earlier than last year.",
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
      "From brand naming to our bridal reels, their team understood the emotion behind every outfit. Brides walk into our boutique showing screenshots of Stratwings posts.",
    author: "Meera Chatterjee",
    role: "Founder & Creative Director",
    company: "Anuraaga Bridal",
    industry: "Fashion & Bridal",
    metricBadge: "4.6x bridal inquiries",
    isSampleData: true,
    video: {
      id: "testimonial-video-hospitality",
      title: "StratWings Production Reel — Hospitality Commercial Film",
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
    title: "Month In A Nutshell — November 2026 Edition",
    excerpt:
      "4.8M+ combined reels views across hospitality & nightlife, our favorite bridal carousel teardown, and celebrating November's Employee of the Month.",
    category: "Month in a Nutshell",
    publishedAt: "2026-11-30",
    displayDate: "Nov 30, 2026",
    readingTime: "4 min read",
    featured: true,
    coverImage: {
      src: "/images/placeholders/studio-editorial.jpg",
      alt: "Stratwings November Month in a Nutshell editorial desk",
      width: 1200,
      height: 900,
    },
  },
  {
    slug: "hospitality-reels-that-convert-bookings",
    title: "Why 80% of Hotel Reels Get Views But Zero Room Bookings—And How We Fix It",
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

