export interface NutshellHighlightItem {
  id: string;
  heading: string;
  body: string;
  metric?: string;
  image?: {
    src: string;
    alt: string;
    aspect?: "16/9" | "3/2" | "4/3";
    objectPosition?: "top" | "center";
  };
  video?: {
    id: string;
    title: string;
    src: string;
    poster: string;
    aspect: "16/9" | "9/16";
  };
  caseStudyHref?: string;
  caseStudyLabel?: string;
  instagramUrl?: string;
}

export interface NutshellEdition {
  slug: string;
  month: string;
  editionLabel: string;
  displayMonth: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  displayDate: string;
  banner: {
    accentHex: string;
    photo: { src: string; alt: string; position?: string };
  };
  featuredBrand: string;
  introHeading: string;
  introBody: string;
  highlights: NutshellHighlightItem[];
}

export const NUTSHELL_EDITIONS: NutshellEdition[] = [
  {
    slug: "november-edition",
    month: "2026-11",
    editionLabel: "November Edition",
    displayMonth: "November 2026",
    title: "Wings of the Month November Edition",
    excerpt:
      "4.8M+ combined reels views across hospitality and nightlife, our flagship bridal storytelling carousel, Chalsa twilight cinema film, and studio highlights.",
    publishedAt: "2026-11-30",
    displayDate: "November 30, 2026",
    banner: {
      accentHex: "#D97706",
      photo: {
        src: "/images/real/grand-casa-rooftop.jpg",
        alt: "Grand Casa open-air rooftop with hanging greenery",
        position: "50% 50%",
      },
    },
    featuredBrand: "Grand Casa",
    introHeading: "Stratwings' November: A Month Full of Ideas, Impact & Action",
    introBody:
      "November brought a fresh wave of festive hospitality launches, viral nightlife Reels, bridal storytelling carousels, and cinema-grade ad films from our Siliguri studio. Here is the best of what our teams shipped this month.",
    highlights: [
      {
        id: "nov-grand-casa",
        heading: "1. GRAND CASA: Turning peak festive demand into +64% direct bookings",
        body: "For Grand Casa's winter and festive calendar, we shifted creative focus away from generic property pan-shots toward sensory twilight suite walkthroughs paired with direct WhatsApp concierge CTAs and Google Business Profile velocity. Peak weekend inventory filled 18 days ahead of schedule while reducing third-party OTA commissions.",
        metric: "+64% direct booking share · 490K top Reel views · 4.8x blended ROAS",
        image: {
          src: "/images/real/grand-casa-rooftop.jpg",
          alt: "The Grand Casa sunlit open-air rooftop banquet showcase in Siliguri",
          aspect: "3/2",
        },
        caseStudyHref: "/work/grand-casa",
        caseStudyLabel: "Read Grand Casa Case Study",
        instagramUrl: "https://www.instagram.com/thegrandcasahotel/reel/DD3tr-4Nv--/",
      },
      {
        id: "nov-anuraaga",
        heading: "2. ANURAAGA: Handwoven bridal storytelling that turns saves into trials",
        body: "Our top-performing feed creative for November was The Heritage Zari Bridal Carousel for Anuraaga. Slide one opened on a golden-hour frame of handwoven craftsmanship with one clear headline, guiding brides directly from Instagram saves into confirmed studio fittings.",
        metric: "148K reach · 6.2K saves · 4.6x bridal appointment lift",
        image: {
          src: "/images/real/anuraaga-feature.jpg",
          alt: "Anuraaga heritage bridal couture editorial campaign",
          aspect: "16/9",
        },
        caseStudyHref: "/work/anuraaga",
        caseStudyLabel: "Read Anuraaga Case Study",
        instagramUrl: "https://www.instagram.com/stratwings/p/C5QvpwbhYVZ/",
      },
      {
        id: "nov-chalsa-film",
        heading: "3. CHALSA HILLTOP RESORT: Twilight Cinema Commercial Cut",
        body: "Shot on location in the Dooars hills, our flagship hospitality commercial blended golden-hour aerial framing, warm resort interiors, and crisp pacing built for both high-retention social ads and website hero playback.",
        video: {
          id: "nutshell-nov-chalsa",
          title: "Chalsa Hilltop Resort: Twilight Cinema Cut",
          src: "https://www.stratwings.com/assets/video/hotel-resort/chalsa-resort-tvc.mp4",
          poster: "/images/real/chalsa-showreel-poster.jpg",
          aspect: "16/9",
        },
      },
      {
        id: "nov-raag",
        heading: "4. RAAG SILIGURI: After-Dark Reels engineered past 60% hold",
        body: "Saturday Night Drop: Raag After-Dark Cut topped our short-form leaderboard with 820K views. A tactile 1.8-second acoustic hook, tight rhythmic jump-cuts synced to crowd energy, and Thursday evening geofenced distribution drove packed weekend tables.",
        metric: "820K views · Sold-out Saturday tables",
        video: {
          id: "nutshell-nov-raag",
          title: "Saturday Night Drop: Raag After-Dark Cut",
          src: "https://www.stratwings.com/assets/video/Reel-03.mp4",
          poster: "/images/real/grand-casa-lobby.jpg",
          aspect: "9/16",
        },
        caseStudyHref: "/work/raag",
        caseStudyLabel: "Read Raag Case Study",
        instagramUrl: "https://www.instagram.com/raaagsiliguri/reel/DDL6ky3Cekd/",
      },
      {
        id: "nov-summit-film",
        heading: "5. SUMMIT ENIGMA: Atmospheric Hill-Resort Launch Film",
        body: "We crafted a mood-first commercial built around misty morning balconies, warm timber suites, and spatial sound design so viewers felt the calm of the mountains within the first three seconds.",
        video: {
          id: "nutshell-nov-summit",
          title: "Summit Enigma: Hilltop Hospitality Film",
          src: "https://www.stratwings.com/assets/video/hotel-resort/summit-enigma/summit-enigma-adfilm.mp4",
          poster: "/images/real/summit-enigma-poster.jpg",
          aspect: "16/9",
        },
      },
      {
        id: "nov-employee",
        heading: "6. STUDIO SPOTLIGHT: Celebrating Riya Sen (Employee of the Month)",
        body: "November's studio honour goes to Riya Sen, Lead Reels Director and Creative Strategist in Siliguri, for directing three back-to-back hospitality shoots and unlocking a 3.4x lift in average 3-second hook retention across Q4 retainers.",
        image: {
          src: "/images/team/team-member-blazer.jpg",
          alt: "Stratwings studio spotlight portrait",
          aspect: "4/3",
          objectPosition: "top",
        },
        caseStudyHref: "/team",
        caseStudyLabel: "Meet the Full Team",
      },
    ],
  },
  {
    slug: "october-edition",
    month: "2026-10",
    editionLabel: "October Edition",
    displayMonth: "October 2026",
    title: "Wings of the Month October Edition",
    excerpt:
      "332K-view 3D CGI toy portal ad, Kolkata Odyssey 28-day concert sell-out, Sunburn Reload citywide CGI, and festive flagship campaigns.",
    publishedAt: "2026-10-31",
    displayDate: "October 31, 2026",
    banner: {
      accentHex: "#C2410C",
      photo: {
        src: "/images/cases/specsbunker-film-1.jpg",
        alt: "Couple at a marigold-decorated door in the SpecsBunker Diwali film",
        position: "50% 50%",
      },
    },
    featuredBrand: "Kolkata Odyssey",
    introHeading: "October: 3D CGI Drops, Festive Launches & Sell-Out Concerts",
    introBody:
      "October was peak festive season across Siliguri and Kolkata. From viral mixed-reality CGI films to 6,000+ crowd festival rollouts and Diwali brand commercials, here is what stood out from our desks.",
    highlights: [
      {
        id: "oct-sushil-toys",
        heading: "1. SUSHIL TOYS: Playful 3D CGI Portal Film hits 332K organic views",
        body: "Our VFX and creative team transformed Siliguri's flagship toy destination into a mixed-reality 3D CGI portal ad film, sparking massive local shares and festive walk-ins across families and gift shoppers.",
        metric: "332K views · Viral mixed-reality CGI rollout",
        instagramUrl: "https://www.instagram.com/sushiltoys_/reel/DR9XwZCkXVv/",
      },
      {
        id: "oct-kolkata-odyssey",
        heading: "2. KOLKATA ODYSSEY: B Praak Live & 28-Day Open-Stage Sell-Out",
        body: "By unifying countdown Reels, creator POV teasers, and segmented Meta retargeting across Kolkata's cultural pockets, Kolkata Odyssey sold out 3,200+ passes five days ahead of doors opening at a 6.1x ROAS.",
        metric: "6.1x ROAS · 6,000+ live crowd · Sold out 5 days early",
        image: {
          src: "/images/real/summit-enigma-poster.jpg",
          alt: "Kolkata Odyssey live open-stage music festival crowd and lighting",
          aspect: "16/9",
        },
        caseStudyHref: "/work/kolkata-odyssey",
        caseStudyLabel: "Read Kolkata Odyssey Case Study",
        instagramUrl: "https://www.instagram.com/kolkataodyssey/reel/DEM9v2Sz2Lw/",
      },
      {
        id: "oct-sunburn-cgi",
        heading: "3. SUNBURN RELOAD SILIGURI: Giant CGI Festival Banner Over the City",
        body: "We dropped a larger-than-life CGI festival banner reveal floating above Siliguri's skyline to kick off pre-event ticket momentum for Sunburn Reload at Utssav Resorts.",
        metric: "64.6K views · Rapid early-bird pass velocity",
        instagramUrl: "https://www.instagram.com/east_unfiltered/reel/DB9YOAQhaaf/",
      },
      {
        id: "oct-tanishq-specsbunker",
        heading: "4. TANISHQ MATIGARA & SPECSBUNKER: Festive Showroom & Diwali Films",
        body: "Our production crew rolled out golden-hour showroom launch films for Tanishq Matigara alongside an emotional Diwali brand ad film for SpecsBunker's retail stores across Siliguri and India.",
        metric: "35.3K views on SpecsBunker Diwali Film · Flagship store launch",
        instagramUrl: "https://www.instagram.com/specsbunker/reel/DP8KRLokuBs/",
      },
      {
        id: "oct-employee",
        heading: "5. STUDIO SPOTLIGHT: Celebrating Devansh Kulkarni (Employee of the Month)",
        body: "October honours go to Devansh Kulkarni, Head of Performance Media & Analytics in Siliguri, for scaling Kolkata Odyssey's ticket funnels to 6.1x ROAS while maintaining profitable acquisition across festive hospitality accounts.",
        image: {
          src: "/images/team/team-member-tshirt.jpg",
          alt: "Stratwings studio spotlight portrait",
          aspect: "4/3",
          objectPosition: "top",
        },
        caseStudyHref: "/culture",
        caseStudyLabel: "Explore Studio Culture",
      },
    ],
  },
  {
    slug: "september-edition",
    month: "2026-09",
    editionLabel: "September Edition",
    displayMonth: "September 2026",
    title: "Wings of the Month September Edition",
    excerpt:
      "Relay Automation's 114K-view Sonos 5.1 audio film, Banyan Bistro's Siliguri launch, Nidhi Tea Durga Puja storytelling, and Trinity vertical shoots.",
    publishedAt: "2026-09-30",
    displayDate: "September 30, 2026",
    banner: {
      accentHex: "#4D7C0F",
      photo: {
        src: "/images/real/trinity-lobby.jpg",
        alt: "Trinity Hotel lobby with green sofas and marble tables",
        position: "50% 78%",
      },
    },
    featuredBrand: "Banyan Bistro",
    introHeading: "September: Architectural Audio, Pujo Storytelling & Local Launches",
    introBody:
      "September balanced high-precision product filmmaking with heartfelt Bengali Durga Puja storytelling and hyperlocal launch playbooks in Siliguri.",
    highlights: [
      {
        id: "sep-relay-sonos",
        heading: "1. RELAY AUTOMATION: Sonos 5.1 Wireless Audio Film crosses 114K views",
        body: "Designed around crisp spatial sound transitions and clean architectural interiors, our smart-home launch film positioned Relay Automation directly in front of luxury architects and homeowners.",
        metric: "114K views · High-intent showroom inquiries",
        instagramUrl: "https://www.instagram.com/relay_automation/reel/DUFWI9Ok1M_/",
      },
      {
        id: "sep-banyan-bistro",
        heading: "2. BANYAN BISTRO: Siliguri Launch & 3.1x Weekend Covers Lift",
        body: "By pairing tactile sourdough and pour-over Reels with structured Google Maps optimization and mobile-first menu UX, Banyan Bistro scaled weekend brunch covers 3.1x inside 45 days.",
        metric: "3.1x weekend covers · #1 local Maps discovery",
        caseStudyHref: "/work/banyan-bistro",
        caseStudyLabel: "Read Banyan Bistro Case Study",
      },
      {
        id: "sep-trinity-reel",
        heading: "3. TRINITY HOTEL & BANQUET: Suite & Banquet Vertical Film Series",
        body: "Our Siliguri production team captured crisp vertical walkthroughs of Trinity's flagship banquet halls and guest suites tailored for wedding planners and festive family bookings.",
        video: {
          id: "nutshell-sep-trinity",
          title: "Trinity Hotel & Banquet: Vertical Suite Showcase",
          src: "https://www.stratwings.com/assets/video/hotel-resort/trinity/reel1.mp4",
          poster: "/images/real/trinity-reel1.jpg",
          aspect: "9/16",
        },
      },
      {
        id: "sep-nidhi-tea",
        heading: "4. NIDHI TEA: Shakti'r Golpo Durga Puja Brand Film",
        body: "Rooted in Bengali warmth and everyday resilience, Shakti'r Golpo celebrated festive mornings over a cup of Nidhi Tea, building deep emotional recall ahead of Pujo retail peaks.",
        instagramUrl: "https://www.instagram.com/nidhitea.siliguri/reel/DehTh09jSuZ/",
      },
      {
        id: "sep-employee",
        heading: "5. STUDIO SPOTLIGHT: Celebrating Ananya Bose (Employee of the Month)",
        body: "Ananya Bose, Brand & Editorial Design Lead in Siliguri, delivered complete visual identities, print menu systems, and modular carousel templates across two flagship hospitality launches back-to-back.",
        image: {
          src: "/images/team/team-member-glasses.jpg",
          alt: "Stratwings studio spotlight portrait",
          aspect: "4/3",
          objectPosition: "top",
        },
        caseStudyHref: "/team",
        caseStudyLabel: "Meet the Full Team",
      },
    ],
  },
  {
    slug: "august-edition",
    month: "2026-08",
    editionLabel: "August Edition",
    displayMonth: "August 2026",
    title: "Wings of the Month August Edition",
    excerpt:
      "Monsoon mountain escapes for Summit Hotels, CP Real Estate luxury residence campaigns, Ray-Ban Meta launch reels, and studio celebrations.",
    publishedAt: "2026-08-31",
    displayDate: "August 31, 2026",
    banner: {
      accentHex: "#0E7490",
      photo: {
        src: "/images/real/summit-reel1.jpg",
        alt: "Clouds over the hills in the Summit monsoon film",
        position: "50% 65%",
      },
    },
    featuredBrand: "Summit Hotels & Resorts",
    introHeading: "August: Monsoon Escapes, Smart Eyewear & High-Velocity Lead Funnels",
    introBody:
      "August saw our creative and performance teams lean into moody monsoon storytelling, sharp tech-retail product reveals, and high-converting property lead funnels.",
    highlights: [
      {
        id: "aug-summit",
        heading: "1. SUMMIT HOTELS & RESORTS: Monsoon Mountain Escape Vertical Series",
        body: "Instead of slowing down during the rains, we turned Darjeeling and Gangtok's misty balconies into an irresistible monsoon escape story that kept mid-week occupancy healthy.",
        video: {
          id: "nutshell-aug-summit",
          title: "Summit Enigma: Monsoon Hospitality Vertical Cut",
          src: "https://www.stratwings.com/assets/video/hotel-resort/summit-enigma/reel1.mp4",
          poster: "/images/real/summit-reel1.jpg",
          aspect: "9/16",
        },
      },
      {
        id: "aug-cp-real-estate",
        heading: "2. CP REAL ESTATE: CP Greens Luxury Residences hits 84% sold",
        body: "Walkthrough Reels paired with crisp WhatsApp site-visit lead forms showcased ready-to-move 3 and 4 BHK residences on Sevoke Road, driving qualified family site visits every week.",
        metric: "84% inventory sold · High-intent site visits",
        instagramUrl: "https://www.instagram.com/cprealestate.in/reel/Darja__iprP/",
      },
      {
        id: "aug-specsbunker-meta",
        heading: "3. SPECSBUNKER × RAY-BAN META: Smart Glasses Launch Reel",
        body: "Fast studio lighting cues and clean product motion brought Ray-Ban Meta smart eyewear to life for tech-curious shoppers across SpecsBunker's retail footprint.",
        metric: "17.2K views · Strong in-store demo bookings",
        instagramUrl: "https://www.instagram.com/specsbunker/reel/DKj1mrpPil9/",
      },
      {
        id: "aug-studio-crew",
        heading: "4. LIFE AT STRATWINGS: Studio Celebrations & Creative Sprints",
        body: "Between back-to-back shoots, our Siliguri crew gathered for festive ethnic day, collaborative creative critiques, and our quarterly showreel review.",
        image: {
          src: "/images/team/stratwings-team-group.jpg",
          alt: "The Stratwings team gathered together at our studio",
          aspect: "4/3",
          objectPosition: "top",
        },
        caseStudyHref: "/culture",
        caseStudyLabel: "Explore Life at Stratwings",
      },
    ],
  },
  {
    slug: "july-edition",
    month: "2026-07",
    editionLabel: "July Edition",
    displayMonth: "July 2026",
    title: "Wings of the Month July Edition",
    excerpt:
      "Kari Leaf storefront CGI, Tiffins by Sagar Freedom Run storytelling, Veda's Events Qawwali recap, and Next.js website conversion builds.",
    publishedAt: "2026-07-31",
    displayDate: "July 31, 2026",
    banner: {
      accentHex: "#92400E",
      photo: {
        src: "/images/real/sagar-reel1.jpg",
        alt: "Host greeting guests in a hotel lobby filmed for Sagar",
        position: "50% 72%",
      },
    },
    featuredBrand: "Tiffins by Sagar",
    introHeading: "July: Storefront CGI, Live Concerts & High-Speed Web Builds",
    introBody:
      "July pushed our creative tech and culinary storytelling forward: mixed-reality storefront holograms, concert aftermovies, and blazing-fast Next.js websites built to convert.",
    highlights: [
      {
        id: "jul-kari-leaf",
        heading: "1. KARI LEAF SILIGURI: Mixed-Reality Storefront CGI & Kitchen Reels",
        body: "We paired eye-catching storefront hologram CGI with authentic behind-the-counter kitchen moments to make SF Road's South Indian dining spot an instant local conversation starter.",
        metric: "13.1K views · Strong weekend table traffic",
        instagramUrl: "https://www.instagram.com/karileaf_slg/reel/DGzpTmNM0TH/",
      },
      {
        id: "jul-sagar",
        heading: "2. TIFFINS BY SAGAR: Taste Like Home & Freedom Run 2026 Film",
        body: "From heartwarming homestyle meal storytelling to fast-cut vertical dining reels, our ongoing content engine keeps Tiffins by Sagar top-of-mind across Siliguri families.",
        video: {
          id: "nutshell-jul-sagar",
          title: "Sagar Dining: Homestyle Culinary Vertical Reel",
          src: "https://www.stratwings.com/assets/video/restaurant/sagar/reel1.mp4",
          poster: "/images/real/sagar-reel1.jpg",
          aspect: "9/16",
        },
        instagramUrl: "https://www.instagram.com/shoaib_nawab09/reel/DRGrBeGiHXr/",
      },
      {
        id: "jul-vedas",
        heading: "3. VEDA'S EVENTS: Sagar Wali Qawwali Cinematic Recap",
        body: "Full teaser rollout, creator amplification, and same-week cinematic recap film at The Cindrella Hotel, Siliguri.",
        metric: "21.4K views · Sold-out live evening",
        instagramUrl: "https://www.instagram.com/vedaseventslg/reel/DEHGjiVIK0Q/",
      },
      {
        id: "jul-web-craft",
        heading: "4. WEB & TECH: Launching Mobile-First Conversion Websites",
        body: "Our engineering desk shipped fast Next.js hospitality and partner storefronts engineered around local SEO schema, clean UX hierarchy, and instant WhatsApp inquiry flows.",
        caseStudyHref: "/work/websites",
        caseStudyLabel: "Explore Website Showcase",
      },
    ],
  },
  {
    slug: "june-edition",
    month: "2026-06",
    editionLabel: "June Edition",
    displayMonth: "June 2026",
    title: "Wings of the Month June Edition",
    excerpt:
      "Istana Resort wellness film, Grand Casa summer dining reels, Siliguri Premier League VFX promos, and Alphabots fintech motion.",
    publishedAt: "2026-06-30",
    displayDate: "June 30, 2026",
    banner: {
      accentHex: "#15803D",
      photo: {
        src: "/images/real/grand-casa-chef-counter.jpg",
        alt: "Chef at the live counter in Grand Casa",
        position: "50% 40%",
      },
    },
    featuredBrand: "Istana Resort & Spa",
    introHeading: "June: Wellness Films, Sports VFX & Summer Hospitality Rollouts",
    introBody:
      "Mid-year kicked off with serene hillside wellness filmmaking, high-energy turf cricket VFX promos, fintech motion explainers, and fresh hospitality campaigns across North Bengal.",
    highlights: [
      {
        id: "jun-istana",
        heading: "1. ISTANA RESORT & SPA: 'To Breathe' Hilltop Wellness Brand Film",
        body: "Crafted on location for Istana by Sagar, this calm sensory hospitality film invited travelers to slow down and book direct hillside wellness stays.",
        instagramUrl: "https://www.instagram.com/stratwings/reel/DWdgtcpCEqQ/",
      },
      {
        id: "jun-grand-casa-summer",
        heading: "2. THE GRAND CASA: Summer Staycation & Dining Reels",
        body: "Crisp vertical dining and suite stories designed to drive mid-year weekend getaways and family dining reservations straight to the hotel concierge.",
        video: {
          id: "nutshell-jun-grand-casa",
          title: "The Grand Casa: Summer Dining & Suite Reel",
          src: "https://www.stratwings.com/assets/video/hotel-resort/grand-casa/reel2.mp4",
          poster: "/images/real/grand-casa-reel2.jpg",
          aspect: "9/16",
        },
        caseStudyHref: "/work/grand-casa",
        caseStudyLabel: "View Grand Casa Work",
      },
      {
        id: "jun-spl-vfx",
        heading: "3. SILIGURI PREMIER LEAGUE: Motion-Tracked Cricket VFX Promo",
        body: "High-tempo turf cricket VFX reels and registration countdown graphics powered 100+ local team signups across Siliguri.",
        metric: "13.2K views · 100+ teams registered",
        instagramUrl: "https://www.instagram.com/siliguripremierleague/reel/DHdczVzhruO/",
      },
      {
        id: "jun-studio-daylight",
        heading: "4. BEHIND THE SCENES: Expanding Siliguri Studio Production",
        body: "We expanded our in-house edit suites, sound design pipeline, and creative strategy pods to handle faster weekly turnaround across retainers.",
        image: {
          src: "/images/team/stratwings-team-group.jpg",
          alt: "Stratwings creative studio collaboration in natural daylight",
          aspect: "16/9",
        },
        caseStudyHref: "/careers",
        caseStudyLabel: "Explore Open Roles",
      },
    ],
  },
];

export function getAllNutshellEditions(): NutshellEdition[] {
  return NUTSHELL_EDITIONS;
}

export function getLatestNutshellEdition(): NutshellEdition {
  return NUTSHELL_EDITIONS[0];
}

export function getNutshellEditionBySlug(slug: string): NutshellEdition | undefined {
  return NUTSHELL_EDITIONS.find((edition) => edition.slug === slug);
}

