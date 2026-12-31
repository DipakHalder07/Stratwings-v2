import type { ServiceDetail } from "@/types/service";

export const SERVICES: ServiceDetail[] = [
  {
    slug: "social-media-marketing",
    index: "01",
    title: "Social Media Marketing",
    shortTitle: "Social Media",
    shortSummary:
      "Social media marketing people send to the group chat. Reels, posts and replies, planned, shot and posted by us.",
    heroHeadline: "From scrolling past to showing up.",
    overview:
      "We run your Instagram, Facebook, LinkedIn and YouTube Shorts: ideas, shoots, edits, captions and replies. Every month we check what worked and do more of it.",
    startingPriceLabel: "From ₹25,000 / mo",
    deliverables: [
      "Monthly content calendar and creative direction",
      "Reels: scripts, shoots and edits",
      "Carousel and grid design",
      "Daily comments, DMs and community management",
      "Creator collaborations and local buzz",
      "Monthly report on reach, saves and enquiries",
    ],
    processSteps: [
      {
        step: "01",
        title: "Voice & Competitor Audit",
        description:
          "Week one, we stalk your competitors (professionally) and find what nobody is posting.",
      },
      {
        step: "02",
        title: "Content Pillars & Production",
        description:
          "We shoot in batches, so you're never posting in a panic at 9 pm.",
      },
      {
        step: "03",
        title: "Publish, Engage & Iterate",
        description:
          "Every two weeks, the winners get a sequel and the flops get retired.",
      },
    ],
    faqs: [
      {
        question: "Do you shoot reels on-site at our hotel, cafe, or studio?",
        answer:
          "Yes, we come to you. Our own crew shoots across Siliguri, North Bengal, Kolkata and travel destinations across India.",
      },
      {
        question: "How soon will we see traction?",
        answer:
          "Most accounts see watch time and reach go up in the first 30 to 45 days, while we test which hooks work for you.",
      },
    ],
    relatedClientSlugs: ["grand-casa", "raag"],
    coverImage: {
      src: "/images/cases/raag-rhythm-film-poster.jpg",
      alt: "Friends raising a toast at Raag, from a film shot for the restaurant",
      width: 1276,
      height: 718,
    },
    tags: ["Instagram Reels", "Grid Art Direction", "Community Growth"],
  },
  {
    slug: "website-design-development",
    index: "02",
    title: "Website Design & Development",
    shortTitle: "Web Design & Dev",
    shortSummary:
      "Website design and development that never takes a Sunday off. Fast Next.js, Shopify and custom sites, built to bring enquiries.",
    heroHeadline: "Your hardest-working employee lives online.",
    overview:
      "Your website talks to customers while you sleep, so let's make it good at its job. We design and build on Next.js, Shopify and headless CMS, with speed, accessibility and enquiries planned in from the start.",
    startingPriceLabel: "From ₹45,000 / project",
    deliverables: [
      "Wireframes and clickable Figma prototypes",
      "Custom mobile-first design",
      "Next.js, React or Shopify Plus / Storefront development",
      "Booking, CRM, WhatsApp and payment integrations",
      "Technical SEO, analytics and 90+ Lighthouse tuning",
    ],
    processSteps: [
      {
        step: "01",
        title: "Discovery & Conversion Mapping",
        description:
          "Before touching a pixel, we find where people get lost, bored or stuck.",
      },
      {
        step: "02",
        title: "Editorial Design & Prototyping",
        description:
          "You click through a real prototype with your real words. Lorem ipsum is banned.",
      },
      {
        step: "03",
        title: "Production Build & Launch QA",
        description:
          "We test on every screen we can find, speed it up and handle the launch.",
      },
    ],
    faqs: [
      {
        question: "Will our team be able to update content without developers?",
        answer:
          "Absolutely. We set it up with clean data or a CMS like Sanity or Shopify admin, so edits take seconds.",
      },
      {
        question: "How long does a typical website build take?",
        answer:
          "Marketing sites launch in 3 to 5 weeks. Custom e-commerce or web apps take 6 to 10 weeks, depending on integrations.",
      },
    ],
    relatedClientSlugs: ["grand-casa"],
    coverImage: {
      src: "/images/websites/shree-shyam-sweets.webp",
      alt: "Shree Shyam Sweets website home page",
      width: 1080,
      height: 675,
    },
    tags: ["Next.js", "Shopify", "UI/UX Systems", "CRO"],
  },
  {
    slug: "seo",
    index: "03",
    title: "Search Engine Optimization (SEO)",
    shortTitle: "SEO",
    shortSummary:
      "SEO services for one simple goal: they Google it, they find you. Technical, local and content SEO, not the shop next door's.",
    heroHeadline: "They Google it. They find you.",
    overview:
      "Ads stop when the budget stops. Good SEO keeps showing up. We fix your site, sort out your Google Business Profile and write pages people actually search for.",
    startingPriceLabel: "From ₹20,000 / mo",
    deliverables: [
      "Technical audit, Core Web Vitals and indexing fixes",
      "Keyword research and local SEO (Siliguri, Kolkata, pan-India)",
      "Google Business Profile and a plan for more reviews",
      "On-page SEO, internal links and structured data",
      "Monthly Search Console and conversion reports",
    ],
    processSteps: [
      {
        step: "01",
        title: "Technical & Local Baseline",
        description:
          "We clear out the broken bits, duplicate pages and Google Maps gaps holding you back.",
      },
      {
        step: "02",
        title: "Content & Authority Sprints",
        description:
          "We write the service pages, local pages and guides your customers are already searching for.",
      },
      {
        step: "03",
        title: "Rank & Pipeline Tracking",
        description:
          "We track clicks, calls, bookings and revenue. Impressions don't pay rent.",
      },
    ],
    faqs: [
      {
        question: "Do you handle Google Maps / Local SEO for hospitality and retail?",
        answer:
          "Yes. For restaurants, hotels, clinics and studios, Google Maps is often the fastest way to new customers.",
      },
    ],
    relatedClientSlugs: ["grand-casa"],
    coverImage: {
      src: "/images/cases/shree-shyam-reel-7.jpg",
      alt: "A mother and daughter walking up to the Shree Shyam Sweets store",
      width: 1280,
      height: 720,
    },
    tags: ["Local SEO", "Technical Audits", "Content Hubs"],
  },
  {
    slug: "paid-ads-ppc",
    index: "04",
    title: "Paid Ads (PPC)",
    shortTitle: "Paid Ads (PPC)",
    shortSummary:
      "Google Ads and Meta Ads where every rupee gets a job, and we check if it showed up to work.",
    heroHeadline: "Every rupee gets a job.",
    overview:
      "A great ad does half the targeting for you. Our media buyers sit next to our editors and writers, so new ads for Meta, Google Search, YouTube and Performance Max get made and tested fast.",
    startingPriceLabel: "From ₹22,000 / mo + ad spend",
    deliverables: [
      "Account clean-up across Meta Ads, Google Search and YouTube",
      "New ads tested every week (UGC, Reels, statics)",
      "Server-side Pixel, CAPI and GA4 conversion tracking",
      "Landing pages and lead forms made for each campaign",
      "ROAS and cost-per-lead tune-ups every two weeks",
    ],
    processSteps: [
      {
        step: "01",
        title: "Tracking & Offer Calibration",
        description:
          "We get the tracking right and sharpen the offer before spending a rupee.",
      },
      {
        step: "02",
        title: "Creative Testing Matrix",
        description:
          "We test different hooks and offers to see who bites.",
      },
      {
        step: "03",
        title: "Scale Winning Funnels",
        description:
          "Winners get more budget. Tired ads get replaced before people get sick of them.",
      },
    ],
    faqs: [
      {
        question: "What minimum ad budget do you recommend?",
        answer:
          "For local leads, we usually start at ₹30,000–₹50,000/month in ad spend. Less than that and there isn't enough data to learn from.",
      },
    ],
    relatedClientSlugs: ["raag"],
    coverImage: {
      src: "/images/cases/hashtag-flame-lounge.jpg",
      alt: "Signature cocktail and flame at Hashtag Siliguri",
      width: 1280,
      height: 720,
    },
    tags: ["Meta Ads", "Google Search", "ROAS Optimization"],
  },
  {
    slug: "branding-identity",
    index: "05",
    title: "Branding & Identity",
    shortTitle: "Branding & Identity",
    shortSummary:
      "Branding and logo design for businesses tired of blending in. Names, logos, packaging and brand books.",
    heroHeadline: "Look like the brand people already talk about.",
    overview:
      "Great marketing can't rescue a forgettable brand. We work out who you are, then design it: name, logo, menus, packaging, signage and the rulebook that keeps it all together.",
    startingPriceLabel: "From ₹40,000 / sprint",
    deliverables: [
      "Brand positioning, naming and messaging",
      "Logos, colours and typography",
      "Packaging, menus, bridal tags and print",
      "Social media look and motion style",
      "A brand book your print and digital teams can use",
    ],
    processSteps: [
      {
        step: "01",
        title: "Positioning Workshop",
        description:
          "Who are you for, and why should they care? We don't leave the room until we know.",
      },
      {
        step: "02",
        title: "Visual Directions",
        description:
          "You see ideas on real signs, menus and boxes, not a lonely logo on a white slide.",
      },
      {
        step: "03",
        title: "System & Rollout Kit",
        description:
          "You get print-ready files, templates and rules anyone can follow.",
      },
    ],
    faqs: [
      {
        question: "Can you refresh our existing brand without starting from scratch?",
        answer:
          "Yes. We keep what people already recognise and fix what's holding it back. Think haircut, not witness protection.",
      },
    ],
    relatedClientSlugs: ["nouri", "lod-siliguri"],
    coverImage: {
      src: "/images/cases/nouri-still-2.jpg",
      alt: "Nouri cafe storefront with its brand signage",
      width: 1920,
      height: 1080,
    },
    tags: ["Visual Identity", "Brand Naming", "Packaging & Print"],
  },
  {
    slug: "content-marketing",
    index: "06",
    title: "Content Marketing",
    shortTitle: "Content Marketing",
    shortSummary:
      "Content marketing with an actual plot. Brand films, photoshoots and blogs people finish.",
    heroHeadline: "Content people finish. On purpose.",
    overview:
      "Hotel films, bridal lookbooks, founder stories and blogs that show up on Google. We find the story first, then bring the cameras.",
    startingPriceLabel: "From ₹30,000 / campaign",
    deliverables: [
      "Photoshoots for food, rooms, fashion and events",
      "Brand documentaries and event aftermovies",
      "Blog posts, founder articles and PR kits",
      "Campaign ideas and seasonal launches",
    ],
    processSteps: [
      {
        step: "01",
        title: "Narrative & Shot List",
        description:
          "We turn your goal into a story, a shot list and a schedule everyone can follow.",
      },
      {
        step: "02",
        title: "Production Day",
        description:
          "Lights, styling, direction and live social capture, all in one well-fed shoot day.",
      },
      {
        step: "03",
        title: "Multi-Format Delivery",
        description:
          "One shoot gives you a main film, Reels, stills and ads for months of posting.",
      },
    ],
    faqs: [
      {
        question: "Do we get raw and multi-ratio exports for ads and print?",
        answer:
          "Yes. Every production package includes web-ready, 9:16 vertical and high-resolution print files.",
      },
    ],
    relatedClientSlugs: ["ns-jewellers", "grand-casa"],
    coverImage: {
      src: "/images/cases/bagan-bari-kitchen.jpg",
      alt: "Kitchen scene from the Bagan Bari brand film",
      width: 1280,
      height: 720,
    },
    tags: ["Brand Films", "Editorial Shoots", "Copywriting"],
  },
  {
    slug: "email-marketing-automation",
    index: "07",
    title: "Email Marketing & Automation",
    shortTitle: "Email & Automation",
    shortSummary:
      "Email marketing and WhatsApp automation that follows up, so you don't have to. Zero leads left on read.",
    heroHeadline: "No lead left on read.",
    overview:
      "Finding a new customer costs money. Bringing back an old one costs a good message. We set up welcome notes, cart reminders, event nudges and WhatsApp follow-ups that sound like a person.",
    startingPriceLabel: "From ₹18,000 / mo",
    deliverables: [
      "Message flows for welcome, post-stay, win-back and VIP customers",
      "Custom email design and writing",
      "WhatsApp Business API and CRM lead routing",
      "Audience groups, A/B tests and inbox delivery setup",
    ],
    processSteps: [
      {
        step: "01",
        title: "Funnel & CRM Audit",
        description:
          "We find where good leads go quiet, from first enquiry to second purchase.",
      },
      {
        step: "02",
        title: "Flow Design & Integration",
        description:
          "We build email and WhatsApp messages that talk to your forms and booking system.",
      },
      {
        step: "03",
        title: "Retention Optimization",
        description:
          "We test timing, subject lines and offers until more people come back.",
      },
    ],
    faqs: [
      {
        question: "Can you connect our website forms directly to WhatsApp and CRM?",
        answer:
          "Yes. You get instant lead alerts, automatic follow-ups and booking links, so enquiries don't slip through.",
      },
    ],
    relatedClientSlugs: ["grand-casa"],
    coverImage: {
      src: "/images/cases/gokul-store-table.jpg",
      alt: "A couple sharing sweets at the Gokul Fresh store",
      width: 1276,
      height: 718,
    },
    tags: ["Lifecycle Flows", "WhatsApp CRM", "Retention"],
  },
  {
    slug: "analytics-reporting",
    index: "08",
    title: "Analytics & Reporting",
    shortTitle: "Analytics & Reporting",
    shortSummary:
      "Marketing analytics without the headache. GA4, tracking and dashboards that show what actually brings in money.",
    heroHeadline: "Know what's working. Drop what isn't.",
    overview:
      "Every project starts with tracking, because guessing is expensive. We set up GA4, Google Tag Manager, Meta CAPI and live Looker Studio dashboards around the numbers you actually care about.",
    startingPriceLabel: "From ₹15,000 / setup",
    deliverables: [
      "GA4 and Google Tag Manager setup",
      "Form, WhatsApp, phone call and e-commerce tracking",
      "Server-side Meta CAPI and Google Ads enhanced conversions",
      "Live Looker Studio dashboards",
      "Monthly plain-English report and next steps",
    ],
    processSteps: [
      {
        step: "01",
        title: "Measurement Plan",
        description:
          "We agree what counts as a win: bookings, good calls or revenue.",
      },
      {
        step: "02",
        title: "Clean Tag Implementation",
        description:
          "We set up the tags and check nothing gets counted twice.",
      },
      {
        step: "03",
        title: "Decision-Ready Reporting",
        description:
          "You get a live dashboard and a short monthly review that tells you what to do next.",
      },
    ],
    faqs: [
      {
        question: "Will we own our GA4, GTM, and ad accounts?",
        answer:
          "100%. Every account, pixel and dashboard is yours from day one.",
      },
    ],
    relatedClientSlugs: ["raag", "grand-casa"],
    coverImage: {
      src: "/images/cases/shree-shyam-reel-2.jpg",
      alt: "Host inside the Shree Shyam Sweets store",
      width: 1280,
      height: 720,
    },
    tags: ["GA4 & GTM", "Attribution", "Looker Dashboards"],
  },
];

