import type { MediaAsset } from "@/types/common";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: "Leadership" | "Creative & Reels" | "Performance & SEO" | "Engineering & Design";
  office: "Siliguri" | "Bangalore";
  photo: MediaAsset;
  bio: string;
  specialties: string[];
  favoriteCampaign: string;
  linkedinUrl?: string;
  instagramUrl?: string;
  needsVerification: boolean;
}

/**
 * Stratwings Team Directory.
 * TODO: Verify every team member's real name, title, bio, photo, and social links
 * against the old static Stratwings website before publishing live.
 */
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "arav-sharma",
    name: "Aarav Sharma (TODO: verify)",
    role: "Co-Founder & Growth Strategy Lead",
    department: "Leadership",
    office: "Siliguri",
    photo: {
      src: "/images/placeholders/studio-editorial.jpg",
      alt: "Co-Founder workspace at Stratwings Siliguri studio",
      width: 1200,
      height: 900,
    },
    bio: "Leads account strategy, hospitality growth sprints, and commercial partnerships across East & South India. Obsessed with tying every creative shoot directly to booked revenue.",
    specialties: ["Growth Strategy", "Hospitality Funnels", "Client Advisory"],
    favoriteCampaign: "Grand Casa Festive Direct Booking Push",
    linkedinUrl: "https://www.linkedin.com/company/stratwings/",
    needsVerification: true,
  },
  {
    id: "riya-sen",
    name: "Riya Sen (TODO: verify)",
    role: "Lead Reels Director & Creative Strategist",
    department: "Creative & Reels",
    office: "Siliguri",
    photo: {
      src: "/images/placeholders/showreel-poster.jpg",
      alt: "Creative director directing on-location commercial shoot",
      width: 1600,
      height: 900,
    },
    bio: "Scripts, directs, and paces Stratwings's signature vertical Reels across hospitality, bridal couture, and nightlife—turning 3-second sensory hooks into viral local recall.",
    specialties: ["Reels Direction", "Retention Editing", "Art Direction"],
    favoriteCampaign: "Raag: 2M+ Reach in 60 Days",
    instagramUrl: "https://www.instagram.com/stratwings/",
    needsVerification: true,
  },
  {
    id: "devansh-kulkarni",
    name: "Devansh Kulkarni (TODO: verify)",
    role: "Head of Performance Media & Analytics",
    department: "Performance & SEO",
    office: "Bangalore",
    photo: {
      src: "/images/placeholders/case-raag.jpg",
      alt: "Performance marketing strategist planning media funnels",
      width: 1600,
      height: 900,
    },
    bio: "Architects Meta CAPI, Google Search, and GA4 attribution systems out of our Bangalore office—ensuring founders see exact CPL, ROAS, and booked leads without vanity fluff.",
    specialties: ["Meta Ads", "Google Search & Maps", "GA4 & GTM Attribution"],
    favoriteCampaign: "Kolkata Odyssey 28-Day Sell-Out Sprint",
    linkedinUrl: "https://www.linkedin.com/company/stratwings/",
    needsVerification: true,
  },
  {
    id: "ananya-bose",
    name: "Ananya Bose (TODO: verify)",
    role: "Brand & Editorial Design Lead",
    department: "Creative & Reels",
    office: "Siliguri",
    photo: {
      src: "/images/placeholders/case-anuraaga.jpg",
      alt: "Brand design direction for bridal and luxury labels",
      width: 1600,
      height: 900,
    },
    bio: "Crafts bespoke brand identities, bridal lookbooks, packaging systems, and Instagram grid aesthetics that elevate ambitious regional brands into category benchmarks.",
    specialties: ["Visual Identity", "Editorial Carousels", "Packaging & Print"],
    favoriteCampaign: "Anuraaga Bridal Identity & Launch",
    instagramUrl: "https://www.instagram.com/stratwings/",
    needsVerification: true,
  },
  {
    id: "rohan-nair",
    name: "Rohan Nair (TODO: verify)",
    role: "Lead Full-Stack Web Engineer",
    department: "Engineering & Design",
    office: "Bangalore",
    photo: {
      src: "/images/placeholders/case-grand-casa.jpg",
      alt: "Web engineering and performance architecture lead",
      width: 1600,
      height: 900,
    },
    bio: "Builds sub-second Next.js, Shopify, and headless CMS web experiences engineered for 90+ mobile Lighthouse scores, WhatsApp lead routing, and technical SEO dominance.",
    specialties: ["Next.js App Router", "Shopify Storefronts", "Technical SEO"],
    favoriteCampaign: "Direct Booking Microsites & CRO Overhauls",
    linkedinUrl: "https://www.linkedin.com/company/stratwings/",
    needsVerification: true,
  },
  {
    id: "priya-agarwal",
    name: "Priya Agarwal (TODO: verify)",
    role: "Client Success & Lifecycle Manager",
    department: "Performance & SEO",
    office: "Siliguri",
    photo: {
      src: "/images/placeholders/case-kolkata-odyssey.jpg",
      alt: "Client success and event operations coordinator",
      width: 1600,
      height: 900,
    },
    bio: "Keeps shoots, calendars, WhatsApp CRM flows, and monthly reviews humming like clockwork—making sure every founder feels like they have an in-house CMO on speed dial.",
    specialties: ["Account Management", "WhatsApp CRM", "Monthly Reporting"],
    favoriteCampaign: "Banyan Bistro Local Discovery System",
    linkedinUrl: "https://www.linkedin.com/company/stratwings/",
    needsVerification: true,
  },
];

