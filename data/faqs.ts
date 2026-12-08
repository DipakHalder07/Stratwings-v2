import type { FaqEntry } from "@/components/shared/FaqAccordion";

export interface FaqCategory {
  title: string;
  items: FaqEntry[];
}

export const AGENCY_FAQ_CATEGORIES: FaqCategory[] = [
  {
    title: "Working With Stratwings",
    items: [
      {
        question: "Where are Stratwings's offices located and which cities do you serve?",
        answer:
          "We operate studios in Siliguri, West Bengal (Punjabi Para) and Bengaluru, Karnataka (Kanakapura Road). Our production crew shoots on-location across North Bengal, Kolkata, Bangalore, and destination venues across India, while our performance, SEO, and web teams serve brands nationwide.",
      },
      {
        question: "How quickly can we kick off after signing?",
        answer:
          "Onboarding starts within 48 hours. Week one locks in tracking (GA4, Meta CAPI, Google Business Profile), brand audit, and your first content/campaign calendar so production starts in week two.",
      },
      {
        question: "Do we keep ownership of our ad accounts, website code, and pixels?",
        answer:
          "Always 100%. Every ad account, domain, GA4 property, Meta pixel, and website repository stays under your brand's ownership from day one.",
      },
    ],
  },
  {
    title: "Reels, Shoots & Retainers",
    items: [
      {
        question: "Do you handle on-site photography and Reels shoots?",
        answer:
          "Yes. Our in-house producers, camera operators, and editors plan shot lists, direct talent/staff on location, and deliver multi-ratio exports for Reels, Stories, Meta Ads, and website banners.",
      },
      {
        question: "What is your typical minimum commitment for monthly retainers?",
        answer:
          "We recommend a 90-day initial sprint so creative testing, SEO, and paid-media learning phases have enough runway to compound, after which retainers continue month-to-month with 30 days' notice.",
      },
      {
        question: "How does your pricing work for ad spend?",
        answer:
          "You pay Meta and Google directly from your own billing method. Stratwings charges a transparent flat monthly management fee or milestone project fee, with zero hidden markups on media spend.",
      },
    ],
  },
  {
    title: "Websites, SEO & Reporting",
    items: [
      {
        question: "What stack do you build websites on?",
        answer:
          "We build bespoke websites on Next.js (App Router, TypeScript, Tailwind CSS) and Shopify, targeting 90+ mobile Lighthouse scores, accessible markup, and easy content updates via structured data or headless CMS tools like Sanity.",
      },
      {
        question: "How do you report results each month?",
        answer:
          "You get a live executive dashboard plus a concise monthly review focused on real business metrics including bookings, qualified WhatsApp leads, calls, ROAS, and organic clicks, alongside next month's creative hypotheses.",
      },
    ],
  },
];

