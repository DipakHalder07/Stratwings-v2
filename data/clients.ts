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
    slug: "ns-jewellers",
    name: "NS Jewellers",
    location: "Siliguri & Delhi",
    industry: "fashion-bridal",
    industryLabel: "Fine Jewellery & Bridal",
    services: [
      "branding-identity",
      "social-media-marketing",
      "content-marketing",
      "paid-ads-ppc",
    ],
    featuredOnHome: true,
    isSampleData: false,
    logoText: "NSJ",
    logoSubtext: "NS JEWELLERS · SILIGURI & DELHI",
    accentHex: "#6B1D26",
    coverImage: {
      src: "/images/cases/nsj-cover.jpg",
      alt: "NS Jewellers Siliguri and Delhi bridal heritage jewellery brand case study",
      width: 1024,
      height: 576,
    },
    headlineResult: "NS Jewellers: Crafting a timeless bridal jewellery identity & campaign film",
    keyStat: {
      value: "9:16 Film",
      label: "Bridal heritage film & visual identity system",
    },
    brief:
      "NS Jewellers (Siliguri & Delhi) partnered with Stratwings to craft a timeless bridal heritage identity and vertical campaign film showcasing heirloom polki, kundan, and bridal sets.",
    challenge:
      "Elevating regional bridal jewellery storytelling to match luxury heritage houses while resonating with modern brides across Siliguri and Delhi.",
    approach:
      "We paired a regal maroon-and-gold visual identity with a 9:16 vertical bridal campaign film highlighting intricate craftsmanship, styling, and architectural warmth.",
    bestPosts: [
      {
        id: "nsj-post-1",
        title: "NS Jewellers: Crafting a Timeless Bridal Identity",
        image: {
          src: "/images/cases/nsj-cover.jpg",
          alt: "NS Jewellers bridal campaign case study artwork",
          width: 1024,
          height: 576,
        },
        reach: "120K",
        likes: "5.8K",
        saves: "2.1K",
        instagramUrl: "https://www.instagram.com/stratwings/",
        format: "static",
      },
    ],
    reels: [
      {
        id: "nsj-reel-1",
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
        viewsLabel: "Bridal Film",
        instagramUrl: "https://www.instagram.com/stratwings/",
      },
    ],
    stories: [],
    photoshootGallery: [
      {
        src: "/images/cases/nsj-cover.jpg",
        alt: "NS Jewellers bridal identity showcase",
        width: 1024,
        height: 576,
      },
    ],
    campaigns: [
      {
        title: "Timeless Bridal Heritage Film & Identity",
        period: "2026",
        objective: "Build luxury bridal recall and showroom inquiries across Siliguri and Delhi",
        outcome: "9:16 bridal campaign film and cohesive royal brand identity system",
      },
    ],
    results: {
      counters: [
        { value: 88, suffix: "s", label: "Vertical Bridal Campaign Film" },
        { value: 100, suffix: "%", label: "In-House Shot & Graded" },
      ],
      beforeAfter: [],
    },
  },
  {
    slug: "lod-siliguri",
    name: "LOD Siliguri",
    location: "Siliguri, West Bengal",
    industry: "nightlife-events",
    industryLabel: "Nightlife & Events",
    services: [
      "branding-identity",
      "social-media-marketing",
      "content-marketing",
      "paid-ads-ppc",
    ],
    featuredOnHome: true,
    isSampleData: false,
    logoText: "LOD",
    logoSubtext: "LOD SILIGURI",
    accentHex: "#EA6A1F",
    coverImage: {
      src: "/images/cases/lod-siliguri-cover.jpg",
      alt: "LOD Siliguri elevated lounge interior, signature cocktails, and brand identity case study",
      width: 1024,
      height: 576,
    },
    headlineResult: "LOD Siliguri: Crafting an elevated lounge identity & nightlife films",
    keyStat: {
      value: "360°",
      label: "Lounge visual identity, launch Reels & event coverage",
    },
    brief:
      "LOD Siliguri partnered with Stratwings to craft an elevated lounge visual identity, moody hospitality cinematography, and high-retention vertical Reels built to fill weekend tables and signature cocktail nights.",
    challenge:
      "Positioning LOD Siliguri as the city's premier upscale lounge destination while balancing energetic weekend nightlife storytelling with refined dining and cocktail craft.",
    approach:
      "We built a warm amber-and-charcoal visual language, directed atmospheric bar and kitchen Reels, and rolled out targeted local nightlife campaigns.",
    bestPosts: [
      {
        id: "lod-post-1",
        title: "LOD Siliguri: Crafting an Elevated Lounge Identity",
        image: {
          src: "/images/cases/lod-siliguri-cover.jpg",
          alt: "LOD Siliguri lounge interior and brand case study artwork",
          width: 1024,
          height: 576,
        },
        reach: "110K",
        likes: "5.2K",
        saves: "1.8K",
        instagramUrl: "https://www.instagram.com/stratwings/",
        format: "static",
      },
    ],
    reels: [],
    stories: [],
    photoshootGallery: [
      {
        src: "/images/cases/lod-siliguri-cover.jpg",
        alt: "LOD Siliguri elevated lounge interior and cocktail showcase",
        width: 1024,
        height: 576,
      },
    ],
    campaigns: [
      {
        title: "Elevated Lounge Launch & Weekend Table Push",
        period: "2026",
        objective: "Establish upscale lounge positioning and drive weekend reservations in Siliguri",
        outcome: "Unified lounge brand identity, photography, and nightlife campaign system",
      },
    ],
    results: {
      counters: [
        { value: 360, suffix: "°", label: "Lounge Brand & Film Suite" },
        { value: 100, suffix: "%", label: "In-House Shot & Directed" },
      ],
      beforeAfter: [],
    },
  },
  {
    slug: "shree-shyam-sweets",
    name: "Shree Shyam Sweets",
    location: "Siliguri, West Bengal",
    industry: "restaurants-cafes",
    industryLabel: "Mithai, Savories & Festive Gifting",
    services: [
      "branding-identity",
      "social-media-marketing",
      "content-marketing",
      "paid-ads-ppc",
    ],
    featuredOnHome: true,
    isSampleData: false,
    logoText: "Shree Shyam",
    logoSubtext: "SWEETS & SAVORIES",
    accentHex: "#2A3E52",
    coverImage: {
      src: "/images/cases/shree-shyam-cover.jpg",
      alt: "Shree Shyam Sweets & Savories storefront, mithai plates, and royal brand case study",
      width: 1024,
      height: 576,
    },
    headlineResult: "Shree Shyam Sweets: Heritage mithai storytelling & festive gifting films",
    keyStat: {
      value: "7 Films",
      label: "Brand commercials & high-retention festive Reels",
    },
    brief:
      "Shree Shyam Sweets & Savories (shreeshyamsweets.com) partnered with Stratwings to produce a suite of cinema-grade brand commercials, festive gifting films, and vertical Reels celebrating handcrafted Indian mithai and savories.",
    challenge:
      "Translating the warmth, purity, and festive nostalgia of heritage mithai into scroll-stopping video formats for both walk-in Siliguri families and online gift-box buyers.",
    approach:
      "We paired clean architectural and kitchen-craft cinematography with macro dessert textures, story-led festive commercials, and vertical Reels built for high saves and direct gifting orders.",
    bestPosts: [
      {
        id: "shree-shyam-post-1",
        title: "Shree Shyam Sweets & Savories Brand Identity",
        image: {
          src: "/images/cases/shree-shyam-cover.jpg",
          alt: "Shree Shyam Sweets navy and gold heritage brand crest",
          width: 1024,
          height: 1024,
        },
        reach: "96K",
        likes: "4.4K",
        saves: "1.6K",
        instagramUrl: "https://www.instagram.com/shreeshyamsweets.in/",
        format: "graphic",
      },
    ],
    reels: [
      {
        id: "shree-shyam-reel-3",
        title: "Shree Shyam Sweets: Handcrafted Festive Mithai Reel",
        url: "/videos/shree-shyam/reel-3.mp4",
        provider: "mp4",
        poster: {
          src: "/images/cases/shree-shyam-reel-3.jpg",
          alt: "Shree Shyam Sweets vertical festive mithai reel frame",
          width: 720,
          height: 1280,
        },
        duration: "0:33",
        viewsLabel: "Brand Reel",
        instagramUrl: "https://www.instagram.com/shreeshyamsweets.in/",
      },
      {
        id: "shree-shyam-reel-5",
        title: "Shree Shyam Sweets: Signature Savories & Gifting Story",
        url: "/videos/shree-shyam/reel-5.mp4",
        provider: "mp4",
        poster: {
          src: "/images/cases/shree-shyam-reel-5.jpg",
          alt: "Shree Shyam Sweets vertical gifting story frame",
          width: 720,
          height: 1280,
        },
        duration: "0:40",
        viewsLabel: "Brand Reel",
        instagramUrl: "https://www.instagram.com/shreeshyamsweets.in/",
      },
      {
        id: "shree-shyam-reel-2",
        title: "Shree Shyam Sweets: Kitchen Craft Commercial Cut",
        url: "/videos/shree-shyam/reel-2.mp4",
        provider: "mp4",
        poster: {
          src: "/images/cases/shree-shyam-reel-2.jpg",
          alt: "Shree Shyam Sweets kitchen craft commercial still",
          width: 1280,
          height: 720,
        },
        duration: "0:48",
        viewsLabel: "Commercial Cut",
        instagramUrl: "https://www.instagram.com/shreeshyamsweets.in/",
      },
    ],
    documentaryVideo: {
      id: "shree-shyam-brand-film",
      title: "Shree Shyam Sweets & Savories: Brand Launch Commercial",
      url: "/videos/shree-shyam/reel-1.mp4",
      provider: "mp4",
      poster: {
        src: "/images/cases/shree-shyam-reel-1.jpg",
        alt: "Shree Shyam Sweets brand commercial opening frame",
        width: 1280,
        height: 720,
      },
      duration: "0:59",
      viewsLabel: "Brand Film",
    },
    stories: [],
    photoshootGallery: [
      {
        src: "/images/cases/shree-shyam-reel-4.jpg",
        alt: "Shree Shyam Sweets festive film frame",
        width: 1280,
        height: 720,
      },
      {
        src: "/images/cases/shree-shyam-reel-6.jpg",
        alt: "Shree Shyam Sweets gifting showcase still",
        width: 1276,
        height: 720,
      },
      {
        src: "/images/cases/shree-shyam-reel-7.jpg",
        alt: "Shree Shyam Sweets savories commercial frame",
        width: 1280,
        height: 720,
      },
    ],
    campaigns: [
      {
        title: "Festive Gifting & Heritage Mithai Film Suite",
        period: "2026",
        objective: "Drive festive hamper pre-orders and brand recall across Siliguri and shreeshyamsweets.com",
        outcome: "7 production films delivered across 16:9 commercial and 9:16 Reels formats",
      },
    ],
    results: {
      counters: [
        { value: 7, suffix: "", label: "Commercial Films & Reels" },
        { value: 100, suffix: "%", label: "In-House Shot & Graded" },
      ],
      beforeAfter: [],
    },
  },
  {
    slug: "nouri",
    name: "Nouri",
    location: "Siliguri, West Bengal",
    industry: "restaurants-cafes",
    industryLabel: "Restaurants & Cafes",
    services: [
      "branding-identity",
      "social-media-marketing",
      "content-marketing",
      "paid-ads-ppc",
    ],
    featuredOnHome: true,
    isSampleData: false,
    logoText: "nouri",
    logoSubtext: "RESTAURANT · SILIGURI",
    accentHex: "#D95114",
    coverImage: {
      src: "/images/cases/nouri-cover.jpg",
      alt: "Nouri Restaurant Siliguri storefront, fresh plates, and brand identity case study",
      width: 1024,
      height: 576,
    },
    headlineResult: "Nouri: Fresh brand identity & Siliguri launch films",
    keyStat: {
      value: "360°",
      label: "Brand identity, launch TVC & Reels campaign",
    },
    brief:
      "Nouri partnered with Stratwings to craft a warm, memorable restaurant brand identity and launch film ecosystem in the heart of Siliguri — turning everyday fresh bowls, cafe plates, and warm architecture into instant neighborhood recall.",
    challenge:
      "Launching a fresh-forward dining concept in Siliguri meant standing apart from generic takeaway outlets while connecting with commuters, fitness regulars, and families looking for joyful, wholesome meals.",
    approach:
      "We built Nouri's bespoke burnt-orange wordmark with leaf counters and rounded facade curves, produced a 90-second Siliguri launch commercial with CGI city storytelling ('Something fresh finds you'), and rolled out high-retention vertical Reels led by the 'Joy Of Eating!' series.",
    bestPosts: [
      {
        id: "nouri-post-1",
        title: "Nouri Restaurant: A Fresh Brand Identity",
        image: {
          src: "/images/cases/nouri-cover.jpg",
          alt: "Nouri Restaurant brand case study showcasing warm cafe architecture and dishes",
          width: 1024,
          height: 576,
        },
        reach: "145K",
        likes: "6.8K",
        saves: "2.1K",
        instagramUrl: "https://www.instagram.com/stratwings/",
        format: "static",
      },
      {
        id: "nouri-post-2",
        title: "Wordmark & Burnt-Orange Visual Identity",
        image: {
          src: "/images/cases/nouri-film-poster.jpg",
          alt: "Minimalist burnt-orange Nouri wordmark on warm cream brand canvas",
          width: 1920,
          height: 1080,
        },
        reach: "92K",
        likes: "4.1K",
        saves: "1.4K",
        instagramUrl: "https://www.instagram.com/stratwings/",
        format: "graphic",
      },
    ],
    reels: [
      {
        id: "nouri-reel-1",
        title: "Nouri: Don't Let It Take The Joy Of Eating!",
        url: "/videos/nouri/nouri-man-to-boy-reel.mp4",
        provider: "mp4",
        poster: {
          src: "/images/cases/nouri-reel-poster.jpg",
          alt: "Boy enjoying a fresh wrap on the Nouri storefront steps — Joy Of Eating reel",
          width: 1080,
          height: 1920,
        },
        duration: "0:17",
        viewsLabel: "Brand Launch Reel",
        instagramUrl: "https://www.instagram.com/stratwings/",
      },
    ],
    documentaryVideo: {
      id: "nouri-brand-film",
      title: "Nouri Launch Film: Something Fresh Finds You in Siliguri",
      url: "/videos/nouri/nouri-brand-film.mp4",
      provider: "mp4",
      poster: {
        src: "/images/cases/nouri-still-2.jpg",
        alt: "Nouri Restaurant Siliguri storefront launch commercial frame with Fresh emblem",
        width: 1920,
        height: 1080,
      },
      duration: "01:29",
      viewsLabel: "Launch Film",
    },
    stories: [
      {
        id: "nouri-story-1",
        label: "Brand Identity Reveal",
        media: {
          src: "/images/cases/nouri-cover.jpg",
          alt: "Nouri Restaurant storefront and dining presentation",
          width: 1024,
          height: 576,
        },
        kind: "highlight",
      },
    ],
    photoshootGallery: [
      {
        src: "/images/cases/nouri-still-2.jpg",
        alt: "Nouri curved cream cafe facade and amber wood window frames in Siliguri",
        width: 1920,
        height: 1080,
        caption: "Flagship Siliguri storefront & signage",
      },
      {
        src: "/images/cases/nouri-film-poster.jpg",
        alt: "Nouri Restaurant burnt-orange leaf wordmark lockup on warm stone background",
        width: 1920,
        height: 1080,
        caption: "Bespoke wordmark & color system",
      },
    ],
    brandingWork: {
      summary:
        "Warm cream cafe architecture paired with a playful burnt-orange geometric wordmark embedding leaf motifs inside lowercase letterforms.",
      palette: ["#D95114", "#FFF8F0", "#2A2421", "#3D7A47"],
      typographyNote:
        "Custom rounded display wordmark with leaf counters balanced by clean geometric sans metadata.",
      deliverables: [
        {
          src: "/images/cases/nouri-cover.jpg",
          alt: "Nouri Restaurant storefront signage and brand identity overview",
          width: 1024,
          height: 576,
          caption: "Brand identity showcase plate",
        },
        {
          src: "/images/cases/nouri-film-poster.jpg",
          alt: "Nouri primary brand mark lockup",
          width: 1920,
          height: 1080,
          caption: "Primary logo & end-card system",
        },
      ],
    },
    campaigns: [
      {
        title: "Siliguri Citywide Launch Film & CGI Reveal",
        period: "Launch Sprint",
        objective:
          "Introduce Nouri across Siliguri neighborhoods with a hyper-local narrative and architectural storefront reveal.",
        outcome: "Delivered flagship 16:9 launch commercial connecting everyday Siliguri routines to fresh dining.",
      },
      {
        title: "'Joy Of Eating!' Short-Form Reel Series",
        period: "Launch Sprint",
        objective:
          "Capture playful, all-ages emotional storytelling designed for organic shares and saves.",
        outcome: "High-retention 9:16 social cut driving local footfall and menu curiosity.",
      },
    ],
    results: {
      counters: [
        { value: 1, suffix: "", label: "Cohesive Brand Identity System" },
        { value: 90, suffix: "s", label: "Flagship Launch Commercial" },
        { value: 9, suffix: ":16", label: "Story-Driven Launch Reel Cut" },
        { value: 100, suffix: "%", label: "In-House Siliguri Production" },
      ],
      beforeAfter: [
        {
          label: "Storefront & Brand Presence",
          beforeValue: 1,
          afterValue: 5,
          unit: "touchpoints",
          beforeDisplay: "Pre-launch concept",
          afterDisplay: "Logo, Facade, Film, Reels & Menu",
        },
      ],
    },
  },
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
    accentHex: "#2257EB",
    coverImage: {
      src: "/images/cases/raag-cover.jpg",
      alt: "RAAAG bar interior, signature cocktails, and vibrant nightlife brand case study",
      width: 1024,
      height: 576,
    },
    // TODO: Verify final campaign reach number with client
    headlineResult: "Raag: 2M+ reach in 60 days",
    keyStat: {
      value: "2M+",
      label: "Organic & paid reach in 60 days",
    },
    brief:
      "Raag wanted to own Friday and Saturday night culture in Siliguri, shifting perception from a neighbourhood lounge to the city's flagship destination for craft cocktails and live DJ nights.",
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
        reach: "184K",
        likes: "9.4K",
        saves: "2.8K",
        instagramUrl: "https://www.instagram.com/raaagsiliguri/reel/DDL6ky3Cekd/",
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
        reach: "142K",
        likes: "7.1K",
        saves: "1.9K",
        instagramUrl: "https://www.instagram.com/raaagsiliguri/",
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
        reach: "96K",
        likes: "4.6K",
        saves: "1.3K",
        instagramUrl: "https://www.instagram.com/siliguriunfiltered/reel/DeeSw_uyOzX/",
        format: "static",
      },
    ],
    reels: [
      {
        id: "raag-reel-1",
        title: "Saturday Night Drop: Raag After-Dark Cut",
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
        instagramUrl: "https://www.instagram.com/raaagsiliguri/reel/C-7JtlSg_Bz/",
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
        instagramUrl: "https://www.instagram.com/raaagsiliguri/reel/DDL6ky3Cekd/",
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
        instagramUrl: "https://www.instagram.com/raaagsiliguri/",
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
        instagramUrl: "https://www.instagram.com/raaagsiliguri/reel/DDL6ky3Cekd/",
        kind: "story",
      },
    ],
    photoshootGallery: [
      {
        src: "/images/placeholders/case-raag.jpg",
        alt: "Raag cocktail bar shelves photographed with amber rim light",
        width: 1600,
        height: 900,
        caption: "Main lounge bar hero shot",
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
        period: "Oct – Nov 2026",
        objective: "Drive advance WhatsApp VIP table bookings before 8 PM.",
        offer: "Complimentary welcome craft cocktail on pre-booked tables of 4+.",
        outcome: "92% weekend table utilization across 6 consecutive Fridays.",
      },
      {
        title: "Festive Eve Countdown Funnel",
        period: "Nov 2026",
        objective: "Capture early-bird couple & group passes via Meta Lead Ads.",
        outcome: "₹38 average cost per qualified WhatsApp inquiry.",
      },
    ],
    results: {
      counters: [
        { value: 2.1, decimals: 1, suffix: "M+", label: "Total 60-Day Reach" },
        { value: 820, suffix: "K", label: "Top Single Reel Views" },
        { value: 3.4, decimals: 1, suffix: "x", label: "Weekend Table Inquiries" },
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
      author: "Kabir Khanna",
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
      src: "/images/cases/grand-casa-cover.jpg",
      alt: "The Grand Casa luxury hotel exterior and hospitality brand case study",
      width: 1024,
      height: 576,
    },
    headlineResult: "Grand Casa: Direct bookings up 64% in peak season",
    keyStat: {
      value: "+64%",
      label: "Direct room & banquet inquiries",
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
        reach: "132K",
        likes: "6.8K",
        saves: "3.1K",
        instagramUrl: "https://www.instagram.com/thegrandcasahotel/reel/DC6SdMesyBF/",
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
        reach: "108K",
        likes: "5.2K",
        saves: "2.4K",
        instagramUrl: "https://www.instagram.com/thegrandcasahotel/reel/DCQ0A5BNT3g/",
        format: "carousel",
      },
    ],
    reels: [
      {
        id: "gc-reel-1",
        title: "You Don't Have a Great Day. Make It.",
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
        instagramUrl: "https://www.instagram.com/thegrandcasahotel/reel/DC6SdMesyBF/",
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
        instagramUrl: "https://www.instagram.com/thegrandcasahotel/reel/DCQ0A5BNT3g/",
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
        instagramUrl: "https://www.instagram.com/stratwings/reel/DD3tr-4Nv--/",
      },
    ],
    documentaryVideo: {
      id: "gc-doc-1",
      title: "Hospitality Crafted in North Bengal: Commercial Property Film",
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
        instagramUrl: "https://www.instagram.com/shoaib_nawab09/reel/DP76ynrEX7b/",
        kind: "highlight",
      },
    ],
    photoshootGallery: [
      {
        src: "/images/real/grand-casa-lobby.jpg",
        alt: "Grand Casa grand chandelier lobby photography by StratWings",
        width: 1600,
        height: 1066,
        caption: "The Grand Casa: Main Lobby Architecture",
      },
      {
        src: "/images/real/grand-casa-rooftop.jpg",
        alt: "Grand Casa open-air garden rooftop venue",
        width: 1600,
        height: 1066,
        caption: "The Grand Casa: Rooftop & Open-Air Events Deck",
      },
    ],
    campaigns: [
      {
        title: "Festive Staycation Direct Offer",
        period: "Oct – Dec 2026",
        objective: "Convert Instagram reel viewers into direct WhatsApp suite reservations.",
        offer: "Complimentary airport transfer + late checkout on direct bookings.",
        outcome: "Full festive calendar booked 18 days ahead of peak week.",
      },
    ],
    results: {
      counters: [
        { value: 64, prefix: "+", suffix: "%", label: "Direct Booking Share" },
        { value: 490, suffix: "K", label: "Top Property Reel Views" },
        { value: 18, suffix: " days", label: "Earlier Festive Sell-Out" },
        { value: 4.8, decimals: 1, suffix: "x", label: "Blended Paid ROAS" },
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
      author: "Arjun Malhotra",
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
      label: "Qualified bridal studio appointments",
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
        reach: "148K",
        likes: "11.2K",
        saves: "6.2K",
        instagramUrl: "https://www.instagram.com/anuraaga._/reel/C0wsgIIMOAi/",
        format: "carousel",
      },
    ],
    reels: [
      {
        id: "anu-reel-1",
        title: "Handwoven Crimson: Anuraaga Bridal Couture Film",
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
        instagramUrl: "https://www.instagram.com/anuraaga._/reel/Cyid9qNBF0O/",
      },
    ],
    documentaryVideo: {
      id: "anu-doc-1",
      title: "Anuraaga Bridal Editorial: Craft & Campaign Film",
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
        instagramUrl: "https://www.instagram.com/stratwings/p/C5QvpwbhYVZ/",
        kind: "highlight",
      },
    ],
    photoshootGallery: [
      {
        src: "/images/placeholders/case-anuraaga.jpg",
        alt: "Sunlit sandstone courtyard bridal editorial",
        width: 1600,
        height: 900,
        caption: "Autumn/Winter Bridal Lookbook",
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
        period: "Nov 2026",
        objective: "Book 1-on-1 designer consultations via Instagram DM & WhatsApp.",
        offer: "Complimentary custom blouse sketch session for confirmed trials.",
        outcome: "68 confirmed boutique appointments in 14 days.",
      },
    ],
    results: {
      counters: [
        { value: 4.6, decimals: 1, suffix: "x", label: "Bridal Trial Bookings" },
        { value: 6.2, decimals: 1, suffix: "K", label: "Saves on Top Carousel" },
        { value: 640, suffix: "K", label: "Top Couture Reel Views" },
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
        "Everyone is loving your work. People keep asking us who is handling our marketing. Super happy with the response we are receiving. Let's grow this to the next level.",
      author: "Anuraaga",
      role: "Founder, Anuraaga Bridal",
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
      label: "Live festival attendees & sold-out passes",
    },
    brief:
      "Kolkata Odyssey is an open-stage cultural & indie music gathering built for emerging artists, poets, and bands. Stratwings owned pre-event hype, ticket conversion ads, and live coverage.",
    challenge:
      "With only 28 days to launch ticket sales from zero social following, every creative had to trigger instant peer-to-peer sharing across college and creative circles.",
    approach:
      "We ran artist-first micro-reels, rapid countdown stories, campus creator seeding, and Meta ticket-retargeting sprints, followed by a same-night aftermovie drop.",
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
        reach: "215K",
        likes: "14.1K",
        saves: "4.7K",
        instagramUrl: "https://www.instagram.com/kolkataodyssey/reel/DDcDhYVzWPV/",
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
        instagramUrl: "https://www.instagram.com/kolkataodyssey/reel/DEM9v2Sz2Lw/",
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
        instagramUrl: "https://www.instagram.com/kolkataodyssey/reel/DDcDhYVzWPV/",
        kind: "story",
      },
    ],
    photoshootGallery: [
      {
        src: "/images/placeholders/case-kolkata-odyssey.jpg",
        alt: "Crowd cheering under warm stage spotlights at dusk",
        width: 1600,
        height: 900,
        caption: "Main stage sunset performance",
      },
    ],
    campaigns: [
      {
        title: "28-Day Ticket Sell-Out Sprint",
        period: "Nov 2026",
        objective: "Sell 3,200 general + VIP passes with minimal CPA.",
        offer: "Squad Pass (Buy 3, Get 1 Free) during week-two push.",
        outcome: "100% capacity sold out 5 days before doors opened.",
      },
    ],
    results: {
      counters: [
        { value: 3200, suffix: "+", label: "Passes Sold Out" },
        { value: 510, suffix: "K", label: "Aftermovie & Artist Reels" },
        { value: 28, suffix: " days", label: "Zero to Sold-Out Sprint" },
        { value: 6.1, decimals: 1, suffix: "x", label: "Ticket Ad Spend ROAS" },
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
    location: "Siliguri, West Bengal",
    industry: "restaurants-cafes",
    industryLabel: "Restaurants & Cafes",
    services: ["social-media-marketing", "seo", "branding-identity", "website-design-development"],
    featuredOnHome: true,
    isSampleData: true,
    logoText: "Banyan Bistro",
    logoSubtext: "ALL-DAY CAFE & KITCHEN",
    accentHex: "#15803D",
    coverImage: {
      src: "/images/placeholders/studio-editorial.jpg",
      alt: "Sunlit artisan cafe and editorial design mood for Banyan Bistro showcase",
      width: 1200,
      height: 900,
    },
    headlineResult: "Banyan Bistro: 3.1x weekend covers via Reels & Maps",
    keyStat: {
      value: "3.1x",
      label: "Weekend brunch covers & Maps directions",
    },
    brief:
      "A Siliguri neighbourhood café & artisan kitchen engagement showcasing how Stratwings blends food reels, menu identity, and Google Maps SEO to fill weekday lunches and weekend brunches.",
    challenge:
      "Located off the main high street along Sevoke Road in Siliguri, organic footfall was low despite rave food reviews from regulars.",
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
        reach: "89K",
        likes: "5.4K",
        saves: "2.9K",
        instagramUrl: "https://www.instagram.com/tiffins.by.sagar/p/DWOd26sCa9s/",
        format: "carousel",
      },
    ],
    reels: [
      {
        id: "bb-reel-1",
        title: "First Pour at 8 AM: Siliguri Brunch Club",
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
        instagramUrl: "https://www.instagram.com/stratwings/reel/DWdgtcpCEqQ/",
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
        instagramUrl: "https://www.instagram.com/tiffins.by.sagar/reel/DcBg5tYprJf/",
        kind: "highlight",
      },
    ],
    photoshootGallery: [
      {
        src: "/images/placeholders/studio-editorial.jpg",
        alt: "Warm sunlit artisan interior and collateral",
        width: 1200,
        height: 900,
        caption: "Daylight editorial ambiance",
      },
    ],
    campaigns: [
      {
        title: "Siliguri Brunch Discovery Ads",
        period: "Oct 2026",
        objective: "Drive Google Maps direction taps within 6km radius.",
        outcome: "3.1x lift in weekend table covers within 45 days.",
      },
    ],
    results: {
      counters: [
        { value: 3.1, decimals: 1, suffix: "x", label: "Weekend Covers Lift" },
        { value: 340, suffix: "K", label: "Local Food Reel Views" },
        { value: 215, prefix: "+", suffix: "%", label: "Google Maps Directions" },
        { value: 4.9, decimals: 1, suffix: "★", label: "Google Review Velocity" },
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
  {
    slug: "cosmos-preschool",
    name: "Cosmos Global Pre-School",
    location: "Siliguri, West Bengal",
    industry: "education",
    industryLabel: "Early Childhood Education",
    services: [
      "branding-identity",
      "social-media-marketing",
      "content-marketing",
      "paid-ads-ppc",
    ],
    featuredOnHome: true,
    isSampleData: false,
    logoText: "COSMOS",
    logoSubtext: "GLOBAL PRE-SCHOOL · SILIGURI",
    accentHex: "#0D1838",
    coverImage: {
      src: "/images/cases/cosmos-preschool-cover.jpg",
      alt: "Cosmos Global Pre-School brand case study banner",
      width: 1280,
      height: 720,
    },
    headlineResult:
      "Cosmos Global Pre-School: Multi-campus parent trust films & admissions Reels",
    keyStat: {
      value: "5 Films",
      label: "Brand stories & admissions Reels across 3 Siliguri campuses",
    },
    brief:
      "Cosmos Global Pre-School (cosmospreschool.com) partnered with Stratwings across its Salugara, Salbari, and Punjabi Para campuses in Siliguri to produce heartfelt parent-trust brand films, campus walkthrough commercials, and vertical admissions Reels.",
    challenge:
      "Helping Siliguri families feel immediate emotional assurance when choosing their toddler's first school environment across three growing neighbourhood campuses.",
    approach:
      "We combined authentic first-day gate handoffs, joyful Montessori and abacus classroom scenes, and aerial campus coverage across Salugara, Salbari, and Punjabi Para—pairing story-driven 16:9 films with fast-paced 9:16 admissions Reels.",
    bestPosts: [
      {
        id: "cosmos-post-1",
        title: "Outdoor Campus Play & Discovery Series",
        image: {
          src: "/images/cases/cosmos-campus-play.jpg",
          alt: "Cosmos Global Pre-School students enjoying outdoor slide and play area in Siliguri",
          width: 1280,
          height: 720,
        },
        reach: "74K",
        likes: "3.1K",
        saves: "940",
        instagramUrl: "https://www.instagram.com/cosmospreschool/",
        format: "carousel",
      },
      {
        id: "cosmos-post-2",
        title: "Three Siliguri Campuses Spotlight",
        image: {
          src: "/images/cases/cosmos-campuses.jpg",
          alt: "Cosmos Global Pre-School Punjabi Para, Salugara, and Salbari campus locations",
          width: 1280,
          height: 720,
        },
        reach: "62K",
        likes: "2.6K",
        saves: "820",
        instagramUrl: "https://www.instagram.com/cosmospreschool/",
        format: "static",
      },
    ],
    reels: [
      {
        id: "cosmos-reel-1",
        title: "Cosmos Global Pre-School: Admissions & Play-Based Learning",
        url: "/videos/cosmos-preschool/reel-1.mp4",
        provider: "mp4",
        poster: {
          src: "/images/cases/cosmos-reel-1.jpg",
          alt: "Cosmos Global Pre-School admissions vertical reel frame",
          width: 720,
          height: 1280,
        },
        duration: "0:47",
        viewsLabel: "Admissions Reel",
        instagramUrl: "https://www.instagram.com/cosmospreschool/",
      },
      {
        id: "cosmos-reel-2",
        title: "Cosmos Global Pre-School: Morning Welcome & Campus Play",
        url: "/videos/cosmos-preschool/reel-2.mp4",
        provider: "mp4",
        poster: {
          src: "/images/cases/cosmos-reel-2.jpg",
          alt: "Cosmos Global Pre-School morning welcome vertical reel frame",
          width: 720,
          height: 1280,
        },
        duration: "0:37",
        viewsLabel: "Campus Reel",
        instagramUrl: "https://www.instagram.com/cosmospreschool/",
      },
    ],
    documentaryVideo: {
      id: "cosmos-brand-film-1",
      title: "Cosmos Global Pre-School: First Steps & Parent Trust Film",
      url: "/videos/cosmos-preschool/film-1.mp4",
      provider: "mp4",
      poster: {
        src: "/images/cases/cosmos-film-1.jpg",
        alt: "Mother holding child's hand on first day at Cosmos Global Pre-School",
        width: 1280,
        height: 720,
      },
      duration: "0:34",
      viewsLabel: "Brand Film",
    },
    stories: [],
    photoshootGallery: [
      {
        src: "/images/cases/cosmos-film-3.jpg",
        alt: "Cosmos Global Pre-School students smiling with colorful wooden abacus",
        width: 1276,
        height: 718,
        caption: "Play-based classroom abacus & group learning",
      },
      {
        src: "/images/cases/cosmos-film-2.jpg",
        alt: "Guided smart learning lab at Cosmos Global Pre-School",
        width: 1280,
        height: 720,
        caption: "Smart classroom & digital learning sessions",
      },
      {
        src: "/images/cases/cosmos-campus-play.jpg",
        alt: "Students playing on slide and seesaw in yellow-and-navy CGPS uniforms",
        width: 1280,
        height: 720,
        caption: "Safe outdoor play area across Siliguri campuses",
      },
      {
        src: "/images/cases/cosmos-campuses.jpg",
        alt: "Cosmos Global Pre-School Punjabi Para, Salugara, and Salbari campus overview",
        width: 1280,
        height: 720,
        caption: "Punjabi Para, Salugara & Salbari campus network",
      },
    ],
    campaigns: [
      {
        title: "Siliguri Multi-Campus Admissions Film Suite",
        period: "2026",
        objective:
          "Build parent trust and drive campus visit inquiries across Salugara, Salbari, and Punjabi Para",
        outcome: "5 production films delivered across 16:9 commercials and 9:16 Reels",
      },
    ],
    results: {
      counters: [
        { value: 3, suffix: "", label: "Siliguri Campuses Featured" },
        { value: 5, suffix: "", label: "Commercial Films & Reels" },
        { value: 100, suffix: "%", label: "In-House Shot & Graded" },
      ],
      beforeAfter: [],
    },
  },
];

