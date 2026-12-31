import type { FaqEntry } from "@/components/shared/FaqAccordion";

export interface FaqCategory {
  title: string;
  items: FaqEntry[];
}

export const AGENCY_FAQ_CATEGORIES: FaqCategory[] = [
  {
    title: "The basics",
    items: [
      {
        question: "What is Stratwings?",
        answer:
          "Stratwings is a full-service digital marketing agency in Siliguri, West Bengal, founded in 2023. One in-house team handles strategy, social media, SEO, ads, websites, branding and video for brands across India. Think of us as your marketing department, with better snacks.",
      },
      {
        question: "Which digital marketing services do you offer?",
        answer:
          "Eight: social media marketing, website design and development, SEO, paid ads (Google and Meta), branding and identity, content marketing, email and WhatsApp automation, and analytics and reporting. We also make brand films, Reels and 3D CGI in-house.",
      },
      {
        question: "How much does digital marketing cost at Stratwings?",
        answer:
          "Monthly packages start from ₹28,000. Individual services start from ₹20,000 a month for SEO, ₹22,000 a month plus ad spend for paid ads, ₹25,000 a month for social media, and ₹45,000 per project for a website. Your final quote depends on scope.",
      },
    ],
  },
  {
    title: "Working with us",
    items: [
      {
        question: "Where is Stratwings located and which cities do you serve?",
        answer:
          "Our studio is in Punjabi Para, Siliguri, West Bengal. We shoot across Siliguri, North Bengal, Kolkata and destination venues across India. Our ads, SEO and web teams work with brands nationwide.",
      },
      {
        question: "How quickly can we kick off after signing?",
        answer:
          "Fast. Onboarding starts within 48 hours. Week one covers tracking (GA4, Meta CAPI, Google Business Profile), a brand audit and your first calendar. Production starts in week two.",
      },
      {
        question: "Do we keep ownership of our ad accounts, website code, and pixels?",
        answer:
          "Always, 100%. Every ad account, domain, GA4 property, Meta pixel and website repository is yours from day one. No hostage situations.",
      },
    ],
  },
  {
    title: "Reels, shoots and retainers",
    items: [
      {
        question: "Do you handle on-site photography and Reels shoots?",
        answer:
          "Yes. Our own crew plans the shots, directs your team on location (nobody has to be an actor) and delivers files sized for Reels, Stories, Meta Ads and website banners.",
      },
      {
        question: "What is your typical minimum commitment for monthly retainers?",
        answer:
          "We recommend starting with 90 days, so SEO, ads and content have time to learn and work. After that it's month to month, with 30 days' notice.",
      },
      {
        question: "How does your pricing work for ad spend?",
        answer:
          "You pay Meta and Google directly. We charge a flat monthly management fee or a project fee, with zero hidden markups on ad spend.",
      },
    ],
  },
  {
    title: "Websites, SEO and reporting",
    items: [
      {
        question: "What stack do you build websites on?",
        answer:
          "Next.js (App Router, TypeScript, Tailwind CSS) and Shopify. We aim for 90+ mobile Lighthouse scores, accessible pages and easy updates through structured data or a CMS like Sanity.",
      },
      {
        question: "How do you report results each month?",
        answer:
          "You get a live dashboard and a short monthly review: bookings, qualified WhatsApp leads, calls, ROAS and organic clicks, plus what we're trying next. No 40-slide decks.",
      },
    ],
  },
];

