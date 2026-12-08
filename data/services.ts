import type { ServiceDetail } from "@/types/service";

// TODO: Verify starting price ranges and deliverables with Stratwings sales team before launch.
export const SERVICES: ServiceDetail[] = [
  {
    slug: "social-media-marketing",
    index: "01",
    title: "Social Media Marketing",
    shortTitle: "Social Media",
    shortSummary:
      "Scroll-stopping reels, editorial feeds, and community systems engineered for reach, saves, and footfall.",
    heroHeadline: "Social channels that move audiences from scroll to booking.",
    overview:
      "We turn Instagram, Facebook, LinkedIn, and YouTube Shorts into compounding brand engines, pairing on-ground production shoots in Siliguri and Bangalore with sharp retention editing and monthly performance loops.",
    startingPriceLabel: "From ₹25,000 / mo",
    deliverables: [
      "Monthly content calendar & creative direction",
      "Short-form Reels scripting, shoots, and retention editing",
      "Editorial carousel & grid design system",
      "Daily community management & DM response playbooks",
      "Creator collaborations & local amplification",
      "Monthly reach, save-rate, and inquiry reporting",
    ],
    processSteps: [
      {
        step: "01",
        title: "Voice & Competitor Audit",
        description:
          "We map your category's content gaps, audience hooks, and visual whitespace in week one.",
      },
      {
        step: "02",
        title: "Content Pillars & Production",
        description:
          "Batch shoots, reel storyboards, and design templates lock in visual consistency without creative fatigue.",
      },
      {
        step: "03",
        title: "Publish, Engage & Iterate",
        description:
          "Every fortnight we double down on top-retention formats and retire underperforming hooks.",
      },
    ],
    faqs: [
      {
        question: "Do you shoot reels on-site at our hotel, cafe, or studio?",
        answer:
          "Yes. Our in-house production crew shoots on location across Siliguri, Kolkata, Bangalore, and travel destinations across India.",
      },
      {
        question: "How soon will we see traction?",
        answer:
          "Most accounts see measurable watch-time and reach lifts within the first 30 to 45 days as our testing sprint identifies winning hooks.",
      },
    ],
    relatedClientSlugs: ["grand-casa", "raag", "anuraaga"],
    coverImage: {
      src: "/images/placeholders/case-grand-casa.jpg",
      alt: "Editorial hospitality campaign photography and short-form social production set",
      width: 1376,
      height: 768,
    },
    tags: ["Instagram Reels", "Grid Art Direction", "Community Growth"],
  },
  {
    slug: "website-design-development",
    index: "02",
    title: "Website Design & Development",
    shortTitle: "Web Design & Dev",
    shortSummary:
      "Fast, conversion-first Next.js, Shopify, and custom websites built to load instantly and sell effortlessly.",
    heroHeadline: "Websites designed like flagships and engineered for speed.",
    overview:
      "Your website is your highest-leverage salesperson. We design bespoke digital experiences and build them on modern stacks (Next.js, Shopify, Headless CMS) with Core Web Vitals, accessibility, and lead conversion baked in.",
    startingPriceLabel: "From ₹45,000 / project",
    deliverables: [
      "UX architecture, wireframes, and interactive Figma prototypes",
      "Bespoke mobile-first UI design system",
      "Next.js, React, or Shopify Plus / Storefront engineering",
      "Booking, CRM, WhatsApp, and payment gateway integrations",
      "Technical SEO schema, analytics, and 90+ Lighthouse tuning",
    ],
    processSteps: [
      {
        step: "01",
        title: "Discovery & Conversion Mapping",
        description:
          "We audit user journeys, drop-off points, and booking or checkout friction before touching a pixel.",
      },
      {
        step: "02",
        title: "Editorial Design & Prototyping",
        description:
          "You review clickable desktop and mobile prototypes with real brand messaging, never lorem ipsum.",
      },
      {
        step: "03",
        title: "Production Build & Launch QA",
        description:
          "Strict TypeScript, responsive QA across devices, speed optimization, and smooth DNS/Vercel handoff.",
      },
    ],
    faqs: [
      {
        question: "Will our team be able to update content without developers?",
        answer:
          "Absolutely. We structure data cleanly or wire up headless CMS tools like Sanity or Shopify admin so edits take seconds.",
      },
      {
        question: "How long does a typical website build take?",
        answer:
          "Marketing sites launch in 3 to 5 weeks; custom e-commerce or web apps take 6 to 10 weeks depending on integrations.",
      },
    ],
    relatedClientSlugs: ["grand-casa", "banyan-bistro"],
    coverImage: {
      src: "/images/placeholders/studio-editorial.jpg",
      alt: "Modern digital design studio desk showing clean web architecture and layout direction",
      width: 1200,
      height: 896,
    },
    tags: ["Next.js", "Shopify", "UI/UX Systems", "CRO"],
  },
  {
    slug: "seo",
    index: "03",
    title: "Search Engine Optimization (SEO)",
    shortTitle: "SEO",
    shortSummary:
      "Technical, local, and content SEO that puts your brand first when high-intent buyers search.",
    heroHeadline: "Own high-intent search from Siliguri to nationwide.",
    overview:
      "Paid clicks stop the day budgets pause; organic search compounds every quarter. We combine technical health fixes, Google Business Profile dominance, and editorial content hubs to drive predictable organic pipeline.",
    startingPriceLabel: "From ₹20,000 / mo",
    deliverables: [
      "Full technical crawl, Core Web Vitals, and indexation repair",
      "Keyword intent mapping & local SEO (Siliguri, Bangalore, pan-India)",
      "Google Business Profile optimization & review velocity playbook",
      "On-page architecture, internal linking, and structured JSON-LD",
      "Monthly search-console & conversion attribution dashboards",
    ],
    processSteps: [
      {
        step: "01",
        title: "Technical & Local Baseline",
        description:
          "Fix crawl bottlenecks, duplicate pages, and Google Maps signals holding back rankings.",
      },
      {
        step: "02",
        title: "Content & Authority Sprints",
        description:
          "Publish intent-matched service pages, local landing pages, and genuinely helpful journal content.",
      },
      {
        step: "03",
        title: "Rank & Pipeline Tracking",
        description:
          "Track non-branded clicks, calls, bookings, and revenue rather than vanity impressions.",
      },
    ],
    faqs: [
      {
        question: "Do you handle Google Maps / Local SEO for hospitality and retail?",
        answer:
          "Yes. Local pack rankings are often the fastest revenue lever for restaurants, hotels, clinics, and studios.",
      },
    ],
    relatedClientSlugs: ["grand-casa", "banyan-bistro"],
    coverImage: {
      src: "/images/real/grand-casa-lobby.jpg",
      alt: "Hospitality interior optimized for local destination search and Maps discovery",
      width: 1400,
      height: 934,
    },
    tags: ["Local SEO", "Technical Audits", "Content Hubs"],
  },
  {
    slug: "paid-ads-ppc",
    index: "04",
    title: "Paid Ads (PPC)",
    shortTitle: "Paid Ads (PPC)",
    shortSummary:
      "Full-funnel Meta and Google performance campaigns built around ROAS, qualified leads, and booked tables.",
    heroHeadline: "Performance media where every rupee answers to pipeline.",
    overview:
      "Creative is the new targeting. Our media buyers work directly beside our video editors and copywriters to ship high-velocity creative tests on Meta, Google Search, YouTube, and Performance Max.",
    startingPriceLabel: "From ₹22,000 / mo + ad spend",
    deliverables: [
      "Account restructure across Meta Ads, Google Search & YouTube",
      "Weekly ad-creative testing sprints (UGC, reels, statics)",
      "Server-side Pixel, CAPI, and GA4 conversion tracking",
      "Dedicated high-converting landing pages & lead forms",
      "Bi-weekly ROAS, CPL, and creative fatigue optimization",
    ],
    processSteps: [
      {
        step: "01",
        title: "Tracking & Offer Calibration",
        description:
          "Verify clean attribution (CAPI + GTM) and sharpen your hook before spending a rupee.",
      },
      {
        step: "02",
        title: "Creative Testing Matrix",
        description:
          "Launch structured hook and offer variations to isolate profitable audiences quickly.",
      },
      {
        step: "03",
        title: "Scale Winning Funnels",
        description:
          "Reallocate spend into proven winners while refreshing creative ahead of ad fatigue.",
      },
    ],
    faqs: [
      {
        question: "What minimum ad budget do you recommend?",
        answer:
          "For local lead generation, we usually start at ₹30,000–₹50,000/month in media spend so campaigns gather statistically useful conversion data.",
      },
    ],
    relatedClientSlugs: ["raag", "kolkata-odyssey", "anuraaga"],
    coverImage: {
      src: "/images/placeholders/case-raag.jpg",
      alt: "Live nightlife entertainment lighting captured for high-ROAS Meta and Search ad creative",
      width: 1376,
      height: 768,
    },
    tags: ["Meta Ads", "Google Search", "ROAS Optimization"],
  },
  {
    slug: "branding-identity",
    index: "05",
    title: "Branding & Identity",
    shortTitle: "Branding & Identity",
    shortSummary:
      "Distinctive visual systems, naming, packaging, and brand books that make your business unmistakable.",
    heroHeadline: "Identities built to command attention and premium pricing.",
    overview:
      "Great marketing can't rescue a forgettable brand. We craft cohesive verbal and visual identities from brand naming and logos to menus, packaging, signage, and digital guidelines.",
    startingPriceLabel: "From ₹40,000 / sprint",
    deliverables: [
      "Brand positioning, naming, and messaging architecture",
      "Primary & secondary logo marks, colour & typography systems",
      "Packaging, menus, bridal tags, and physical collateral",
      "Social grid art direction & motion identity cues",
      "Comprehensive Brand Book ready for print and digital teams",
    ],
    processSteps: [
      {
        step: "01",
        title: "Positioning Workshop",
        description:
          "Clarify who you serve, what makes you different, and the emotional territory you own.",
      },
      {
        step: "02",
        title: "Visual Directions",
        description:
          "Explore curated moodboards and real-world mockups, never isolated logos on white slides.",
      },
      {
        step: "03",
        title: "System & Rollout Kit",
        description:
          "Deliver production-ready vector assets, templates, and clear brand usage rules.",
      },
    ],
    faqs: [
      {
        question: "Can you refresh our existing brand without starting from scratch?",
        answer:
          "Yes. We regularly run brand evolutions that preserve hard-earned recognition while elevating typography, colour, and digital polish.",
      },
    ],
    relatedClientSlugs: ["anuraaga", "banyan-bistro"],
    coverImage: {
      src: "/images/placeholders/case-anuraaga.jpg",
      alt: "Bespoke bridal identity, fabric tones, and tactile packaging showcase",
      width: 1376,
      height: 768,
    },
    tags: ["Visual Identity", "Brand Naming", "Packaging & Print"],
  },
  {
    slug: "content-marketing",
    index: "06",
    title: "Content Marketing",
    shortTitle: "Content Marketing",
    shortSummary:
      "Editorial shoots, documentary brand films, and long-form stories that build authority and trust.",
    heroHeadline: "Original photography, films, and editorial copy worth sharing.",
    overview:
      "We pair commercial art direction with strategic storytelling, producing hospitality films, bridal lookbooks, founder stories, and search-ready editorial journals that elevate perception across every touchpoint.",
    startingPriceLabel: "From ₹30,000 / campaign",
    deliverables: [
      "Art-directed commercial photoshoots (food, rooms, fashion, events)",
      "Story-based brand documentaries & event aftermovies",
      "Editorial blog posts, founder thought leadership & PR kits",
      "Campaign concepts & seasonal launch storytelling",
    ],
    processSteps: [
      {
        step: "01",
        title: "Narrative & Shot List",
        description:
          "Translate campaign goals into a tight creative treatment, styling guide, and shoot schedule.",
      },
      {
        step: "02",
        title: "Production Day",
        description:
          "Lighting, styling, camera direction, and live social capture orchestrated in one efficient shoot.",
      },
      {
        step: "03",
        title: "Multi-Format Delivery",
        description:
          "One shoot yields hero films, vertical reels, print stills, and ad variations for months of distribution.",
      },
    ],
    faqs: [
      {
        question: "Do we get raw and multi-ratio exports for ads and print?",
        answer:
          "Every production package includes web-optimized, 9:16 vertical, and high-resolution print-ready deliverables.",
      },
    ],
    relatedClientSlugs: ["anuraaga", "kolkata-odyssey", "grand-casa"],
    coverImage: {
      src: "/images/placeholders/case-kolkata-odyssey.jpg",
      alt: "Cultural stage performance filmed for documentary storytelling and content campaigns",
      width: 1376,
      height: 768,
    },
    tags: ["Brand Films", "Editorial Shoots", "Copywriting"],
  },
  {
    slug: "email-marketing-automation",
    index: "07",
    title: "Email Marketing & Automation",
    shortTitle: "Email & Automation",
    shortSummary:
      "Lifecycle email, WhatsApp journeys, and CRM workflows that turn one-time buyers into loyal advocates.",
    heroHeadline: "Automated journeys that nurture leads while your team sleeps.",
    overview:
      "Acquiring a customer once is expensive; bringing them back systematically is where real margin lives. We design welcome flows, cart recovery, event reminders, and WhatsApp CRM automations that feel personal, not spammy.",
    startingPriceLabel: "From ₹18,000 / mo",
    deliverables: [
      "Lifecycle flow mapping (welcome, post-stay, win-back, VIP)",
      "Custom responsive email design & copywriting",
      "WhatsApp Business API & CRM lead routing automations",
      "Audience segmentation, A/B testing & deliverability setup",
    ],
    processSteps: [
      {
        step: "01",
        title: "Funnel & CRM Audit",
        description:
          "Identify where warm leads stall between inquiry, visit, and repeat purchase.",
      },
      {
        step: "02",
        title: "Flow Design & Integration",
        description:
          "Build automated email + WhatsApp sequences synced cleanly with your forms and booking stack.",
      },
      {
        step: "03",
        title: "Retention Optimization",
        description:
          "Test timing, subject lines, and offers to steadily grow repeat revenue.",
      },
    ],
    faqs: [
      {
        question: "Can you connect our website forms directly to WhatsApp and CRM?",
        answer:
          "Yes. We automate instant lead notifications, follow-ups, and calendar booking links so zero inquiries slip through.",
      },
    ],
    relatedClientSlugs: ["grand-casa", "anuraaga"],
    coverImage: {
      src: "/images/real/grand-casa-rooftop.jpg",
      alt: "Evening hospitality lounge experience paired with automated guest lifecycle follow-ups",
      width: 1400,
      height: 934,
    },
    tags: ["Lifecycle Flows", "WhatsApp CRM", "Retention"],
  },
  {
    slug: "analytics-reporting",
    index: "08",
    title: "Analytics & Reporting",
    shortTitle: "Analytics & Reporting",
    shortSummary:
      "Clean GA4, GTM, attribution, and executive dashboards so you always know what actually drives revenue.",
    heroHeadline: "Crystal-clear attribution with zero vanity metrics and zero guesswork.",
    overview:
      "Every Stratwings engagement starts with measurement hygiene. We implement GA4, Google Tag Manager, Meta CAPI, and live Looker Studio dashboards tailored to the KPIs founders and marketing heads actually care about.",
    startingPriceLabel: "From ₹15,000 / setup",
    deliverables: [
      "GA4 & Google Tag Manager event architecture",
      "Form, WhatsApp, phone call, and e-commerce conversion tracking",
      "Server-side Meta CAPI & Google Ads enhanced conversions",
      "Real-time executive Looker Studio dashboards",
      "Monthly plain-English insights & next-month action plans",
    ],
    processSteps: [
      {
        step: "01",
        title: "Measurement Plan",
        description:
          "Define the exact business actions (bookings, qualified calls, revenue) every channel is judged on.",
      },
      {
        step: "02",
        title: "Clean Tag Implementation",
        description:
          "Deploy audited GTM containers and verify zero duplicate firing across web and checkout flows.",
      },
      {
        step: "03",
        title: "Decision-Ready Reporting",
        description:
          "Deliver live dashboards plus concise monthly reviews that tell you what to scale next.",
      },
    ],
    faqs: [
      {
        question: "Will we own our GA4, GTM, and ad accounts?",
        answer:
          "100%. Every account, pixel, and dashboard lives under your brand's ownership from day one.",
      },
    ],
    relatedClientSlugs: ["raag", "grand-casa"],
    coverImage: {
      src: "/images/real/summit-enigma-poster.jpg",
      alt: "Panoramic hospitality landscape campaign backed by full-funnel conversion attribution",
      width: 1600,
      height: 900,
    },
    tags: ["GA4 & GTM", "Attribution", "Looker Dashboards"],
  },
];

