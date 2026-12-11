import type { ServiceSlug } from "@/types/common";

export interface PricingPackage {
  id: string;
  name: string;
  badge?: string;
  tagline: string;
  monthlyInrLabel: string;
  idealFor: string;
  highlighted?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface CalculatorServiceOption {
  slug: ServiceSlug;
  label: string;
  description: string;
  billingType: "monthly" | "one-time";
  minInr: number;
  maxInr: number;
}

// TODO: Confirm final INR pricing packages and quote calculator ranges with Stratwings leadership.
export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: "starter-growth",
    name: "Launchpad",
    tagline: "Consistent editorial social presence & local discovery for rising brands.",
    monthlyInrLabel: "₹28,000 – ₹42,000 / mo",
    idealFor: "Cafes, boutiques, clinics & local businesses",
    features: [
      "12 curated posts + carousels per month",
      "6 high-retention Reels (scripted + edited)",
      "Google Business Profile & Local SEO upkeep",
      "Monthly performance & insights review",
      "Dedicated account coordinator on WhatsApp",
    ],
    ctaLabel: "Choose Launchpad",
  },
  {
    id: "scale-retainer",
    name: "Growth Engine",
    badge: "Most Popular",
    tagline: "Full-funnel Reels production + Meta & Google performance media that compounds.",
    monthlyInrLabel: "₹55,000 – ₹85,000 / mo",
    idealFor: "Hotels, bridal labels, nightlife & multi-outlet restaurants",
    highlighted: true,
    features: [
      "On-location monthly production shoot day",
      "12–16 Reels + full editorial grid & Stories",
      "Meta Ads & Google Search management (CAPI + GA4)",
      "WhatsApp lead funnel & landing page optimization",
      "Bi-weekly creative testing & executive dashboard",
      "Priority 48-hour weekend event turnaround",
    ],
    ctaLabel: "Start Growth Engine",
  },
  {
    id: "flagship-partner",
    name: "Flagship Partner",
    tagline: "Dedicated brand film, Reels production, 3D CGI & full-stack growth squad.",
    monthlyInrLabel: "₹1,10,000+ / mo",
    idealFor: "Luxury resorts, D2C brands, funded startups & regional leaders",
    features: [
      "Everything in Growth Engine + documentary brand films",
      "Continuous Next.js / Shopify CRO & technical SEO",
      "Email & WhatsApp CRM retention automation",
      "Creator seeding, PR kits & seasonal campaign launches",
      "Direct founder-level strategy reviews",
    ],
    ctaLabel: "Talk to Leadership",
  },
];

export const CALCULATOR_SERVICES: CalculatorServiceOption[] = [
  {
    slug: "social-media-marketing",
    label: "Social Media & Reels Production",
    description: "Monthly calendar, shoots, Reels editing & community management",
    billingType: "monthly",
    minInr: 25000,
    maxInr: 45000,
  },
  {
    slug: "paid-ads-ppc",
    label: "Paid Ads (Meta & Google PPC)",
    description: "Campaign setup, creative testing & ROAS optimization (excl. ad spend)",
    billingType: "monthly",
    minInr: 20000,
    maxInr: 35000,
  },
  {
    slug: "seo",
    label: "Search Engine & Local SEO",
    description: "Google Maps pack, technical SEO & monthly content hubs",
    billingType: "monthly",
    minInr: 18000,
    maxInr: 32000,
  },
  {
    slug: "content-marketing",
    label: "Editorial Shoots & Brand Films",
    description: "Art-directed photography, lookbooks & documentary films",
    billingType: "one-time",
    minInr: 30000,
    maxInr: 65000,
  },
  {
    slug: "website-design-development",
    label: "Website Design & Development",
    description: "Custom Next.js or Shopify site engineered for speed & conversions",
    billingType: "one-time",
    minInr: 45000,
    maxInr: 120000,
  },
  {
    slug: "branding-identity",
    label: "Branding & Visual Identity",
    description: "Positioning, logo system, palette, packaging & brand guidelines",
    billingType: "one-time",
    minInr: 40000,
    maxInr: 85000,
  },
  {
    slug: "email-marketing-automation",
    label: "Email & WhatsApp CRM Automation",
    description: "Automated welcome, booking reminder & win-back journeys",
    billingType: "monthly",
    minInr: 16000,
    maxInr: 28000,
  },
  {
    slug: "analytics-reporting",
    label: "GA4, GTM & Attribution Setup",
    description: "Conversion tracking, Meta CAPI & executive Looker dashboard",
    billingType: "one-time",
    minInr: 15000,
    maxInr: 25000,
  },
];

