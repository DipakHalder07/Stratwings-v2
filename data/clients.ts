import type { ClientCaseStudy } from "@/types/client";

/**
 * Seeded Stratwings Client Portfolio & Case Studies.
 * ONE typed entry here powers:
 *  - Featured horizontal slider on Home (/)
 *  - Reels showcase on Home (/)
 *  - Filterable Portfolio grid (/work)
 *  - Complete Client Showcase template (/work/[slug]) + dynamic OG image
 *
 * TODO: Replace all sample metrics, quotes, external video URLs, Instagram links,
 * and placeholder photography with verified client data before production launch.
 */
export const CLIENTS: ClientCaseStudy[] = [
  {
    slug: "raag",
    name: "Raag",
    location: "Siliguri, West Bengal",
    industry: "nightlife-events",
    industryLabel: "Nightlife & Events",
    services: ["social-media-marketing", "paid-ads-ppc", "content-marketing", "analytics-reporting"],
    featuredOnHome: true,
    isSampleData: true,
    logoText: "RAAG",
    logoSubtext: "DANCE BAR & PUB",
    accentHex: "#FF4D1C",
    coverImage: {
      src: "/images/placeholders/case-raag.jpg",
      alt: "Atmospheric luxury bar and lounge interior with amber lighting for Raag nightlife campaign",
      width: 1600,
      height: 900,
    },
    // TODO: Verify final campaign reach number with client
    headlineResult: "Raag: 2M+ reach in 60 days",
    keyStat: {
      value: "2M+",
      label: "Organic & paid reach in 60 days (sample)",
    },
    brief:
      "Raag wanted to own Friday and Saturday night culture in Siliguri—shifting perception from a neighbourhood lounge to the city's flagship destination for craft cocktails and live DJ nights.",
    challenge:
      "Weekend competition spiked rapidly while static event flyers were getting ignored in Instagram feeds. Table inquiries were inconsistent on weekdays and relied purely on walk-ins.",
    approach:
      "We built a 48-hour weekend content engine: on-site Friday shooting, beat-synced vertical reels live by Tuesday, hyperlocal Meta Ads geofenced within 12km, and direct WhatsApp table-reservation funnels.",
    bestPosts: [
      {
        id: "raag-post-1",
        title: "Signature Smoked Negroni Pour Carousel",
        image: {
          src: "/images/placeholders/case-raag.jpg",
          alt: "Amber lit bar counter showcasing signature cocktails at Raag",
          width: 1600,
          height: 900,
        },
        reach: "184K (sample)",
        likes: "9.4K",
        saves: "2.8K",
        instagramUrl: "https://www.instagram.com/raagsiliguri",
        format: "carousel",
      },
      {
        id: "raag-post-2",
        title: "Saturday Headliner Lineup Drop",
        image: {
          src: "/images/real/raag-post.jpg",
          alt: "Raag Space Odyssey neon night poster designed by StratWings",
          width: 1200,
          height: 1200,
        },
        reach: "142K (sample)",
        likes: "7.1K",
        saves: "1.9K",
        instagramUrl: "https://www.instagram.com/raagsiliguri",
        format: "graphic",
      },
      {
        id: "raag-post-3",
        title: "After-Dark Table Experience Editorial",
        image: {
          src: "/images/placeholders/showreel-poster.jpg",
          alt: "Behind-the-scenes lighting setup for Raag night film",
          width: 1600,
          height: 900,
        },
        reach: "96K (sample)",
        likes: "4.6K",
        saves: "1.3K",
        instagramUrl: "https://www.instagram.com/raagsiliguri",
        format: "static",
      },
    ],
    reels: [
      {
        id: "raag-reel-1",
        title: "Saturday Night Drop — Raag After-Dark Cut",
        url: "https://www.stratwings.com/assets/video/Reel-03.mp4",
        provider: "mp4",
        poster: {
          src: "/images/placeholders/reel-hospitality.jpg",
          alt: "Vertical cocktail pour reel frame for Raag",
          width: 900,
          height: 1600,
        },
        duration: "0:24",
        viewsLabel: "820K views",
        instagramUrl: "https://www.instagram.com/raagsiliguri",
      },
      {
        id: "raag-reel-2",
        title: "Bartender Craft: 3-Second Fire Garnish Hook",
        url: "https://www.stratwings.com/assets/video/hotel-resort/trinity/reel1.mp4",
        provider: "mp4",
        poster: {
          src: "/images/real/trinity-reel1.jpg",
          alt: "Bar shelves glowing in warm amber light during cocktail reel",
          width: 900,
          height: 1600,
        },
        duration: "0:19",
        viewsLabel: "540K views",
        instagramUrl: "https://www.instagram.com/raagsiliguri",
      },
    ],
    documentaryVideo: {
      id: "raag-doc-1",
      title: "Inside Raag: Crafting Siliguri's After-Dark Flagship (Hospitality Reel Cut)",
      url: "https://www.stratwings.com/assets/video/hotel-resort/istana.mp4",
      provider: "mp4",
      poster: {
        src: "/images/placeholders/case-raag.jpg",
        alt: "Widescreen brand film still for Raag lounge",
        width: 1600,
        height: 900,
      },
      duration: "01:14",
      viewsLabel: "Brand Film",
    },
    stories: [
      {
        id: "raag-story-1",
        label: "Weekend Guestlist",
        media: {
          src: "/images/placeholders/reel-hospitality.jpg",
          alt: "Weekend guestlist story creative for Raag",
          width: 900,
          height: 1600,
        },
        instagramUrl: "https://www.instagram.com/stratwings/",
        kind: "highlight",
      },
      {
        id: "raag-story-2",
        label: "Cocktail Lab",
        media: {
          src: "/images/placeholders/case-raag.jpg",
          alt: "Cocktail bar stories highlight for Raag",
          width: 1600,
          height: 900,
        },
        instagramUrl: "https://www.instagram.com/stratwings/",
        kind: "story",
      },
    ],
    photoshootGallery: [
      {
        src: "/images/placeholders/case-raag.jpg",
        alt: "Raag cocktail bar shelves photographed with amber rim light",
        width: 1600,
        height: 900,
        caption: "Main lounge bar hero shot (TODO: replace with Raag shoot)",
      },
      {
        src: "/images/placeholders/reel-hospitality.jpg",
        alt: "Close-up signature coupe cocktail pour",
        width: 900,
        height: 1600,
        caption: "Signature menu editorial lighting",
      },
      {
        src: "/images/placeholders/showreel-poster.jpg",
        alt: "Production team capturing moody lounge film",
        width: 1600,
        height: 900,
        caption: "On-site commercial production BTS",
      },
    ],
    campaigns: [
      {
        title: "Midnight Vinyl Fridays",
        period: "Oct – Nov 2026 (sample)",
        objective: "Drive advance WhatsApp VIP table bookings before 8 PM.",
        offer: "Complimentary welcome craft cocktail on pre-booked tables of 4+.",
        outcome: "92% weekend table utilization across 6 consecutive Fridays (sample).",
      },
      {
        title: "Festive Eve Countdown Funnel",
        period: "Nov 2026 (sample)",
        objective: "Capture early-bird couple & group passes via Meta Lead Ads.",
        outcome: "₹38 average cost per qualified WhatsApp inquiry (sample).",
      },
    ],
    results: {
      counters: [
        { value: 2.1, decimals: 1, suffix: "M+", label: "Total 60-Day Reach (sample)" },
        { value: 820, suffix: "K", label: "Top Single Reel Views (sample)" },
        { value: 3.4, decimals: 1, suffix: "x", label: "Weekend Table Inquiries (sample)" },
        { value: 48, suffix: "h", label: "Shoot-to-Publish Turnaround" },
      ],
      beforeAfter: [
        {
          label: "Monthly Instagram Reach",
          beforeValue: 180,
          afterValue: 1050,
          unit: "K",
          beforeDisplay: "180K",
          afterDisplay: "1.05M",
        },
        {
          label: "Avg. Reel Watch Completion",
          beforeValue: 21,
          afterValue: 64,
          unit: "%",
          beforeDisplay: "21%",
          afterDisplay: "64%",
        },
        {
          label: "Weekly WhatsApp Table Leads",
          beforeValue: 35,
          afterValue: 120,
          unit: "leads",
          beforeDisplay: "35/wk",
          afterDisplay: "120/wk",
        },
      ],
    },
    testimonial: {
      quote:
        "Stratwings shoots on Friday night, turns around razor-sharp reels by Tuesday, and keeps our Saturday guestlist consistently oversubscribed.",
      author: "Kabir Khanna (TODO: sample)",
      role: "Managing Partner, Raag",
    },
    // TODO: Replace with verified Raag PDF case study deck
    caseStudyPdfUrl: "/downloads/stratwings-case-study-sample.pdf",
  },
  {
    slug: "grand-casa",
    name: "Grand Casa",
    location: "Siliguri, West Bengal",
    industry: "hotels-resorts",
    industryLabel: "Hotels & Resorts",
    services: ["social-media-marketing", "website-design-development", "seo", "paid-ads-ppc"],
    featuredOnHome: true,
    isSampleData: true,
    logoText: "GRAND CASA",
    logoSubtext: "LUXURY HOTEL",
    accentHex: "#D97706",
    coverImage: {
      src: "/images/placeholders/case-grand-casa.jpg",
      alt: "Twilight infinity pool terrace and architectural lighting at Grand Casa luxury hotel",
      width: 1600,
      height: 900,
    },
    headlineResult: "Grand Casa: Direct bookings up 64% in peak season",
    keyStat: {
      value: "+64%",
      label: "Direct room & banquet inquiries (sample)",
    },
    brief:
      "Grand Casa partnered with Stratwings to cement its luxury hospitality foothold in Siliguri and shift high-margin suite and wedding banquet bookings away from high-commission OTAs.",
    challenge:
      "OTA commissions ate into margin while social channels lacked architectural storytelling, room-tier clarity, and frictionless direct inquiry journeys.",
    approach:
      "We paired golden-hour suite and poolside films with high-intent Google Local SEO, banquet lead-gen campaigns, and WhatsApp concierge routing.",
    bestPosts: [
      {
        id: "gc-post-1",
        title: "Golden Hour Poolside Suite Tour",
        image: {
          src: "/images/real/grand-casa-lobby.jpg",
          alt: "Grand Casa chandelier lobby shot by StratWings",
          width: 1600,
          height: 1066,
        },
        reach: "132K (sample)",
        likes: "6.8K",
        saves: "3.1K",
        instagramUrl: "https://www.instagram.com/thegrandcasahotel/",
        format: "carousel",
      },
      {
        id: "gc-post-2",
        title: "Weekend Melodies & Sky Rooftop",
        image: {
          src: "/images/real/grand-casa-post.jpg",
          alt: "The Grand Casa Weekend Melodies live music creative",
          width: 1080,
          height: 1350,
        },
        reach: "108K (sample)",
        likes: "5.2K",
        saves: "2.4K",
        instagramUrl: "https://www.instagram.com/thegrandcasahotel/",
        format: "carousel",
      },
    ],
    reels: [
      {
        id: "gc-reel-1",
        title: "You Don't Have a Great Day — Make It",
        url: "https://www.stratwings.com/assets/video/hotel-resort/grand-casa/reel1.mp4",
        provider: "mp4",
        poster: {
          src: "/images/real/grand-casa-reel1.jpg",
          alt: "Grand Casa signature mocktail reel poster",
          width: 900,
          height: 1600,
        },
        duration: "0:22",
        viewsLabel: "490K views",
        instagramUrl: "https://www.instagram.com/thegrandcasahotel/",
      },
      {
        id: "gc-reel-2",
        title: "Grand Casa Luxury Property Tour",
        url: "https://www.stratwings.com/assets/video/hotel-resort/grand-casa/reel2.mp4",
        provider: "mp4",
        poster: {
          src: "/images/real/grand-casa-reel2.jpg",
          alt: "Grand Casa suite & hospitality experience reel",
          width: 900,
          height: 1600,
        },
        duration: "0:28",
        viewsLabel: "310K views",
        instagramUrl: "https://www.instagram.com/thegrandcasahotel/",
      },
      {
        id: "gc-reel-3",
        title: "Rooftop & Banquet Evenings at Grand Casa",
        url: "https://www.stratwings.com/assets/video/hotel-resort/grand-casa/reel3.mp4",
        provider: "mp4",
        poster: {
          src: "/images/real/grand-casa-reel3.jpg",
          alt: "Grand Casa banquet and rooftop event reel",
          width: 900,
          height: 1600,
        },
        duration: "0:26",
        viewsLabel: "275K views",
        instagramUrl: "https://www.instagram.com/thegrandcasahotel/",
      },
    ],
    documentaryVideo: {
      id: "gc-doc-1",
      title: "Hospitality Crafted in North Bengal — Commercial Property Film",
      url: "https://www.stratwings.com/assets/video/hotel-resort/chalsa-resort-tvc.mp4",
      provider: "mp4",
      poster: {
        src: "/images/real/chalsa-showreel-poster.jpg",
        alt: "Hospitality brand commercial film frame",
        width: 1600,
        height: 900,
      },
      duration: "01:12",
      viewsLabel: "Property Film",
    },
    stories: [
      {
        id: "gc-story-1",
        label: "Suite Walkthroughs",
        media: {
          src: "/images/real/grand-casa-rooftop.jpg",
          alt: "Grand Casa rooftop terrace story highlight",
          width: 1600,
          height: 1066,
        },
        instagramUrl: "https://www.instagram.com/thegrandcasahotel/",
        kind: "highlight",
      },
    ],
    photoshootGallery: [
      {
        src: "/images/real/grand-casa-lobby.jpg",
        alt: "Grand Casa grand chandelier lobby photography by StratWings",
        width: 1600,
        height: 1066,
        caption: "The Grand Casa — Main Lobby Architecture",
      },
      {
        src: "/images/real/grand-casa-rooftop.jpg",
        alt: "Grand Casa open-air garden rooftop venue",
        width: 1600,
        height: 1066,
        caption: "The Grand Casa — Rooftop & Open-Air Events Deck",
      },
    ],
    campaigns: [
      {
        title: "Festive Staycation Direct Offer",
        period: "Oct – Dec 2026 (sample)",
        objective: "Convert Instagram reel viewers into direct WhatsApp suite reservations.",
        offer: "Complimentary airport transfer + late checkout on direct bookings.",
        outcome: "Full festive calendar booked 18 days ahead of peak week (sample).",
      },
    ],
    results: {
      counters: [
        { value: 64, prefix: "+", suffix: "%", label: "Direct Booking Share (sample)" },
        { value: 490, suffix: "K", label: "Top Property Reel Views (sample)" },
        { value: 18, suffix: " days", label: "Earlier Festive Sell-Out (sample)" },
        { value: 4.8, decimals: 1, suffix: "x", label: "Blended Paid ROAS (sample)" },
      ],
      beforeAfter: [
        {
          label: "Direct Website & WhatsApp Bookings",
          beforeValue: 28,
          afterValue: 46,
          unit: "%",
          beforeDisplay: "28%",
          afterDisplay: "46%",
        },
        {
          label: "Google Maps Calls / Month",
          beforeValue: 210,
          afterValue: 590,
          unit: "calls",
          beforeDisplay: "210",
          afterDisplay: "590",
        },
      ],
    },
    testimonial: {
      quote:
        "Stratwings rebuilt how guests discover Grand Casa online. Instead of generic room photos, their reels captured the atmosphere of our property.",
      author: "Arjun Malhotra (TODO: sample)",
      role: "General Manager, Grand Casa",
    },
    // TODO: Replace with verified Grand Casa PDF case study deck
    caseStudyPdfUrl: "/downloads/stratwings-case-study-sample.pdf",
  },
  {
    slug: "anuraaga",
    name: "Anuraaga",
    location: "Siliguri & Kolkata, West Bengal",
    industry: "fashion-bridal",
    industryLabel: "Fashion & Bridal",
    services: ["branding-identity", "social-media-marketing", "content-marketing", "paid-ads-ppc"],
    featuredOnHome: true,
    isSampleData: true,
    logoText: "Anuraaga",
    logoSubtext: "BRIDAL COUTURE",
    accentHex: "#B91C1C",
    coverImage: {
      src: "/images/placeholders/case-anuraaga.jpg",
      alt: "Indian bridal couture editorial portrait in a sunlit sandstone courtyard for Anuraaga",
      width: 1600,
      height: 900,
    },
    headlineResult: "Anuraaga: 4.6x bridal appointment lift",
    keyStat: {
      value: "4.6x",
      label: "Qualified bridal studio appointments (sample)",
    },
    brief:
      "Rooted in the emotional journey of modern Indian brides, Anuraaga brought Stratwings onboard from naming and identity through full social media and bridal film execution.",
    challenge:
      "Launching a fresh bridal label in a heritage-heavy market meant earning immediate editorial prestige while driving tangible boutique trials during wedding season.",
    approach:
      "We crafted Anuraaga's visual identity, shot golden-hour courtyard couture lookbooks, and ran carousel + reel funnels targeting brides-to-be and wedding planners.",
    bestPosts: [
      {
        id: "anu-post-1",
        title: "The Heritage Bridal Lookbook Campaign",
        image: {
          src: "/images/real/anuraaga-feature.jpg",
          alt: "Anuraaga real bridal couture collection shoot by StratWings",
          width: 1200,
          height: 1500,
        },
        reach: "148K (sample)",
        likes: "11.2K",
        saves: "6.2K",
        instagramUrl: "https://www.instagram.com/anuraaga._",
        format: "carousel",
      },
    ],
    reels: [
      {
        id: "anu-reel-1",
        title: "Handwoven Crimson — Anuraaga Bridal Couture Film",
        url: "https://www.stratwings.com/assets/video/hotel-resort/sagar-group/reel1.mp4",
        provider: "mp4",
        poster: {
          src: "/images/real/anuraaga-feature.jpg",
          alt: "Bridal couture lehenga detail reel frame",
          width: 1200,
          height: 1500,
        },
        duration: "0:31",
        viewsLabel: "640K views",
        instagramUrl: "https://www.instagram.com/anuraaga._",
      },
    ],
    documentaryVideo: {
      id: "anu-doc-1",
      title: "Anuraaga Bridal Editorial — Craft & Campaign Film",
      url: "https://www.stratwings.com/assets/video/hotel-resort/summit-enigma/summit-enigma-adfilm.mp4",
      provider: "mp4",
      poster: {
        src: "/images/real/summit-enigma-poster.jpg",
        alt: "StratWings brand campaign film frame",
        width: 1600,
        height: 900,
      },
      duration: "01:30",
      viewsLabel: "Couture Film",
    },
    stories: [
      {
        id: "anu-story-1",
        label: "Trousseau Trials",
        media: {
          src: "/images/placeholders/case-anuraaga.jpg",
          alt: "Bridal trousseau trial highlight",
          width: 1600,
          height: 900,
        },
        instagramUrl: "https://www.instagram.com/stratwings/",
        kind: "highlight",
      },
    ],
    photoshootGallery: [
      {
        src: "/images/placeholders/case-anuraaga.jpg",
        alt: "Sunlit sandstone courtyard bridal editorial",
        width: 1600,
        height: 900,
        caption: "Autumn/Winter Bridal Lookbook (TODO: replace with Anuraaga stills)",
      },
      {
        src: "/images/placeholders/studio-editorial.jpg",
        alt: "Brand swatch and lookbook collateral on studio desk",
        width: 1200,
        height: 900,
        caption: "Print tags, swatches & packaging study",
      },
    ],
    brandingWork: {
      summary:
        "Complete brand naming, refined editorial wordmark, warm sandstone & sindoor colour palette, and tactile garment tags designed for luxury unboxing.",
      palette: ["#8F1D24", "#C99A5B", "#F6EFE6", "#1C1817"],
      typographyNote:
        "High-contrast editorial serif paired with crisp geometric metadata for price cards, lookbooks, and digital carousels.",
      deliverables: [
        {
          src: "/images/placeholders/studio-editorial.jpg",
          alt: "Anuraaga brand collateral and colour palette samples",
          width: 1200,
          height: 900,
          caption: "Brand system & packaging collateral",
        },
      ],
    },
    campaigns: [
      {
        title: "Private Bridal Styling Week",
        period: "Nov 2026 (sample)",
        objective: "Book 1-on-1 designer consultations via Instagram DM & WhatsApp.",
        offer: "Complimentary custom blouse sketch session for confirmed trials.",
        outcome: "68 confirmed boutique appointments in 14 days (sample).",
      },
    ],
    results: {
      counters: [
        { value: 4.6, decimals: 1, suffix: "x", label: "Bridal Trial Bookings (sample)" },
        { value: 6.2, decimals: 1, suffix: "K", label: "Saves on Top Carousel (sample)" },
        { value: 640, suffix: "K", label: "Top Couture Reel Views (sample)" },
        { value: 100, suffix: "%", label: "Organic Word-of-Mouth Brand Recall" },
      ],
      beforeAfter: [
        {
          label: "Monthly Studio Appointments",
          beforeValue: 18,
          afterValue: 83,
          unit: "visits",
          beforeDisplay: "18/mo",
          afterDisplay: "83/mo",
        },
        {
          label: "Post Save-to-Like Ratio",
          beforeValue: 12,
          afterValue: 55,
          unit: "%",
          beforeDisplay: "12%",
          afterDisplay: "55%",
        },
      ],
    },
    testimonial: {
      quote:
        "From brand naming to our bridal reels, their team understood the emotion behind every outfit. Brides walk into our boutique showing screenshots of Stratwings posts.",
      author: "Meera Chatterjee (TODO: sample)",
      role: "Founder & Creative Director, Anuraaga",
    },
  },
  {
    slug: "kolkata-odyssey",
    name: "Kolkata Odyssey",
    location: "Kolkata, West Bengal",
    industry: "nightlife-events",
    industryLabel: "Nightlife & Events",
    services: ["social-media-marketing", "paid-ads-ppc", "content-marketing"],
    featuredOnHome: true,
    isSampleData: true,
    logoText: "KOLKATA ODYSSEY",
    logoSubtext: "OPEN STAGE FESTIVAL",
    accentHex: "#EA580C",
    coverImage: {
      src: "/images/placeholders/case-kolkata-odyssey.jpg",
      alt: "Live indie music open stage festival with warm spotlights and crowd at Kolkata Odyssey",
      width: 1600,
      height: 900,
    },
    headlineResult: "Kolkata Odyssey: 3,200+ tickets sold out 5 days early",
    keyStat: {
      value: "3,200+",
      label: "Live festival attendees & sold-out passes (sample)",
    },
    brief:
      "Kolkata Odyssey is an open-stage cultural & indie music gathering built for emerging artists, poets, and bands. Stratwings owned pre-event hype, ticket conversion ads, and live coverage.",
    challenge:
      "With only 28 days to launch ticket sales from zero social following, every creative had to trigger instant peer-to-peer sharing across college and creative circles.",
    approach:
      "We ran artist-first micro-reels, rapid countdown stories, campus creator seeding, and Meta ticket-retargeting sprints—followed by a same-night aftermovie drop.",
    bestPosts: [
      {
        id: "ko-post-1",
        title: "Open Stage Lineup Reveal Poster Series",
        image: {
          src: "/images/placeholders/case-kolkata-odyssey.jpg",
          alt: "Stage lighting and crowd energy at Kolkata Odyssey",
          width: 1600,
          height: 900,
        },
        reach: "215K (sample)",
        likes: "14.1K",
        saves: "4.7K",
        instagramUrl: "https://www.instagram.com/stratwings/",
        format: "carousel",
      },
    ],
    reels: [
      {
        id: "ko-reel-1",
        title: "60 Seconds of Pure Kolkata Open-Stage Magic",
        url: "https://www.stratwings.com/assets/video/hotel-resort/summit-enigma/reel1.mp4",
        provider: "mp4",
        poster: {
          src: "/images/real/summit-reel1.jpg",
          alt: "Summit & Event vertical highlight reel frame",
          width: 900,
          height: 1600,
        },
        duration: "0:42",
        viewsLabel: "510K views",
        instagramUrl: "https://www.instagram.com/stratwings/",
      },
    ],
    documentaryVideo: {
      id: "ko-doc-1",
      title: "Event Production & Live Campaign Film",
      url: "https://www.stratwings.com/assets/video/hotel-resort/grand-summit-ad1.mp4",
      provider: "mp4",
      poster: {
        src: "/images/placeholders/case-kolkata-odyssey.jpg",
        alt: "Official aftermovie frame of Kolkata Odyssey",
        width: 1600,
        height: 900,
      },
      duration: "01:48",
      viewsLabel: "Official Aftermovie",
    },
    stories: [
      {
        id: "ko-story-1",
        label: "Live Backstage",
        media: {
          src: "/images/placeholders/case-kolkata-odyssey.jpg",
          alt: "Backstage artist story frame",
          width: 1600,
          height: 900,
        },
        instagramUrl: "https://www.instagram.com/stratwings/",
        kind: "story",
      },
    ],
    photoshootGallery: [
      {
        src: "/images/placeholders/case-kolkata-odyssey.jpg",
        alt: "Crowd cheering under warm stage spotlights at dusk",
        width: 1600,
        height: 900,
        caption: "Main stage sunset performance (TODO: replace with event stills)",
      },
    ],
    campaigns: [
      {
        title: "28-Day Ticket Sell-Out Sprint",
        period: "Nov 2026 (sample)",
        objective: "Sell 3,200 general + VIP passes with minimal CPA.",
        offer: "Squad Pass (Buy 3, Get 1 Free) during week-two push.",
        outcome: "100% capacity sold out 5 days before doors opened (sample).",
      },
    ],
    results: {
      counters: [
        { value: 3200, suffix: "+", label: "Passes Sold Out (sample)" },
        { value: 510, suffix: "K", label: "Aftermovie & Artist Reels (sample)" },
        { value: 28, suffix: " days", label: "Zero to Sold-Out Sprint (sample)" },
        { value: 6.1, decimals: 1, suffix: "x", label: "Ticket Ad Spend ROAS (sample)" },
      ],
      beforeAfter: [
        {
          label: "Daily Ticket Velocity (Week 1 vs Week 4)",
          beforeValue: 42,
          afterValue: 265,
          unit: "passes",
          beforeDisplay: "42/day",
          afterDisplay: "265/day",
        },
      ],
    },
  },
  {
    slug: "banyan-bistro",
    name: "Banyan Bistro",
    location: "Bangalore, Karnataka",
    industry: "restaurants-cafes",
    industryLabel: "Restaurants & Cafes",
    services: ["social-media-marketing", "seo", "branding-identity", "website-design-development"],
    featuredOnHome: true,
    isSampleData: true,
    logoText: "Banyan Bistro",
    logoSubtext: "ALL-DAY CAFE & KITCHEN (SAMPLE)",
    accentHex: "#15803D",
    coverImage: {
      src: "/images/placeholders/studio-editorial.jpg",
      alt: "Sunlit artisan cafe and editorial design mood for Banyan Bistro sample showcase",
      width: 1200,
      height: 900,
    },
    headlineResult: "Banyan Bistro: 3.1x weekend covers via Reels & Maps",
    keyStat: {
      value: "3.1x",
      label: "Weekend brunch covers & Maps directions (sample)",
    },
    brief:
      "A sample Bangalore neighbourhood café & artisan kitchen engagement showcasing how Stratwings blends food reels, menu identity, and Google Maps SEO to fill weekday lunches and weekend brunches.",
    challenge:
      "Located off the main high street in South Bangalore, organic footfall was low despite rave food reviews from regulars.",
    approach:
      "We refreshed menu storytelling, launched ASMR kitchen-to-table reels, optimized Google Business Profile categories/photos, and launched a fast mobile menu + table booking microsite.",
    bestPosts: [
      {
        id: "bb-post-1",
        title: "Sunday Sourdough & Pour-Over Carousel",
        image: {
          src: "/images/placeholders/studio-editorial.jpg",
          alt: "Sunlit artisan café mood board and photography",
          width: 1200,
          height: 900,
        },
        reach: "89K (sample)",
        likes: "5.4K",
        saves: "2.9K",
        instagramUrl: "https://www.instagram.com/stratwings/",
        format: "carousel",
      },
    ],
    reels: [
      {
        id: "bb-reel-1",
        title: "First Pour at 8 AM — South Bangalore Brunch Club",
        url: "https://www.stratwings.com/assets/video/hotel-resort/sagar-group/reel1.mp4",
        provider: "mp4",
        poster: {
          src: "/images/real/sagar-reel1.jpg",
          alt: "Hospitality dining vertical reel",
          width: 900,
          height: 1600,
        },
        duration: "0:21",
        viewsLabel: "340K views",
        instagramUrl: "https://www.instagram.com/sagargroupofhotels/",
      },
    ],
    stories: [
      {
        id: "bb-story-1",
        label: "Weekend Specials",
        media: {
          src: "/images/placeholders/studio-editorial.jpg",
          alt: "Weekend specials menu highlight",
          width: 1200,
          height: 900,
        },
        instagramUrl: "https://www.instagram.com/stratwings/",
        kind: "highlight",
      },
    ],
    photoshootGallery: [
      {
        src: "/images/placeholders/studio-editorial.jpg",
        alt: "Warm sunlit artisan interior and collateral",
        width: 1200,
        height: 900,
        caption: "Daylight editorial ambiance (TODO: replace with restaurant photography)",
      },
    ],
    campaigns: [
      {
        title: "Bangalore Brunch Discovery Ads",
        period: "Oct 2026 (sample)",
        objective: "Drive Google Maps direction taps within 6km radius.",
        outcome: "3.1x lift in weekend table covers within 45 days (sample).",
      },
    ],
    results: {
      counters: [
        { value: 3.1, decimals: 1, suffix: "x", label: "Weekend Covers Lift (sample)" },
        { value: 340, suffix: "K", label: "Local Food Reel Views (sample)" },
        { value: 215, prefix: "+", suffix: "%", label: "Google Maps Directions (sample)" },
        { value: 4.9, decimals: 1, suffix: "★", label: "Google Review Velocity (sample)" },
      ],
      beforeAfter: [
        {
          label: "Monthly Google Maps Direction Taps",
          beforeValue: 420,
          afterValue: 1320,
          unit: "taps",
          beforeDisplay: "420",
          afterDisplay: "1,320",
        },
      ],
    },
  },
];

