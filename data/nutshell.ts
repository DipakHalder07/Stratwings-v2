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
      "4.8M+ combined Reels views, a twilight film in Chalsa and one very full Saturday night.",
    publishedAt: "2026-11-30",
    displayDate: "November 30, 2026",
    banner: {
      accentHex: "#D97706",
      photo: {
        src: "/images/real/grand-casa-bartenders.jpg",
        alt: "Grand Casa bartenders pouring cocktails",
        position: "50% 50%",
      },
    },
    featuredBrand: "Grand Casa",
    introHeading: "November: Full rooms, late nights and 4.8M+ views",
    introBody:
      "Festive hotels, packed lounges and films shot in the hills. Here's what our Siliguri studio got up to.",
    highlights: [
      {
        id: "nov-grand-casa",
        heading: "1. GRAND CASA: Direct bookings up 64%",
        body: "We swapped slow lobby pans for twilight suite walkthroughs, then sent people straight to WhatsApp. Peak weekends filled 18 days early, with fewer commissions going to travel sites.",
        metric: "+64% direct booking share · 490K top Reel views · 4.8x blended ROAS",
        image: {
          src: "/images/real/grand-casa-chef-counter.jpg",
          alt: "Chef at the live counter in Grand Casa",
          aspect: "3/2",
        },
        caseStudyHref: "/work/grand-casa",
        caseStudyLabel: "Read Grand Casa Case Study",
        instagramUrl: "https://www.instagram.com/thegrandcasahotel/reel/DD3tr-4Nv--/",
      },
      {
        id: "nov-chalsa-film",
        heading: "2. CHALSA HILLTOP RESORT: The twilight film",
        body: "Golden hour in the Dooars does half the work. We did the other half: aerials, warm interiors and a cut made for social ads and the website.",
        video: {
          id: "nutshell-nov-chalsa",
          title: "Chalsa Hilltop Resort: Twilight Cinema Cut",
          src: "https://www.stratwings.com/assets/video/hotel-resort/chalsa-resort-tvc.mp4",
          poster: "/images/real/chalsa-film-family.jpg",
          aspect: "16/9",
        },
      },
      {
        id: "nov-raag",
        heading: "3. RAAG SILIGURI: The Reel that sold out Saturday",
        body: "820K views, more than any other Reel we made this month. A 1.8-second sound hook, cuts that move with the crowd and a well-timed Thursday evening push. The tables did the rest.",
        metric: "820K views · Sold-out Saturday tables",
        video: {
          id: "nutshell-nov-raag",
          title: "Saturday Night Drop: Raag After-Dark Cut",
          src: "https://www.stratwings.com/assets/video/Reel-03.mp4",
          poster: "/images/cases/raag-jingle-rave-reel-poster.jpg",
          aspect: "9/16",
        },
        caseStudyHref: "/work/raag",
        caseStudyLabel: "Read Raag Case Study",
        instagramUrl: "https://www.instagram.com/raaagsiliguri/reel/DDL6ky3Cekd/",
      },
      {
        id: "nov-summit-film",
        heading: "4. SUMMIT ENIGMA: A film that makes you exhale",
        body: "Misty balconies, warm timber rooms and the sound of absolutely nothing urgent. You feel the mountains within three seconds.",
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
        heading: "5. EMPLOYEE OF THE MONTH: Saheli Karmakar",
        body: "Our Brand Manager led three hospitality campaigns back to back. We got tired just watching. Take a bow, Saheli.",
        image: {
          src: "/images/team/team-member-blazer.jpg",
          alt: "Saheli Karmakar, Brand Manager at Stratwings",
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
      "A 332K-view toy portal, a giant CGI banner over Siliguri and a Diwali film with feelings.",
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
    featuredBrand: "SpecsBunker",
    introHeading: "October: CGI, Diwali and very little sleep",
    introBody:
      "Peak festive season in Siliguri. We made toys fly, hung a banner over the city and may have cried at our own Diwali film.",
    highlights: [
      {
        id: "oct-sushil-toys",
        heading: "1. SUSHIL TOYS: The toy portal with 332K organic views",
        body: "We turned Siliguri's favourite toy shop into a 3D CGI portal. Kids wanted in. So did we.",
        metric: "332K views · Viral mixed-reality CGI rollout",
        instagramUrl: "https://www.instagram.com/sushiltoys_/reel/DR9XwZCkXVv/",
      },
      {
        id: "oct-sunburn-cgi",
        heading: "2. SUNBURN RELOAD SILIGURI: A giant banner over the city",
        body: "Was it really there? No. Did people look up? Also possible. A CGI banner over the skyline kicked off the buzz for Sunburn Reload at Utssav Resorts.",
        metric: "64.6K views · Rapid early-bird pass velocity",
        instagramUrl: "https://www.instagram.com/east_unfiltered/reel/DB9YOAQhaaf/",
      },
      {
        id: "oct-tanishq-specsbunker",
        heading: "3. TANISHQ MATIGARA & SPECSBUNKER: Showroom gold and a Diwali film",
        body: "Golden-hour launch films for Tanishq Matigara, and a SpecsBunker Diwali film that makes you want to call home.",
        metric: "35.3K views on SpecsBunker Diwali Film · Flagship store launch",
        instagramUrl: "https://www.instagram.com/specsbunker/reel/DP8KRLokuBs/",
      },
      {
        id: "oct-employee",
        heading: "4. EMPLOYEE OF THE MONTH: Salas Barman",
        body: "Our Editor and Motion Designer kept the festive Reels coming all season, and every one of them was crisp. Take a bow, Salas.",
        image: {
          src: "/images/team/team-member-tshirt.jpg",
          alt: "Salas Barman, Editor & Motion Designer at Stratwings",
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
      "A 114K-view film you can almost hear, a Pujo story over tea and a banquet hall worth getting married for.",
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
    featuredBrand: "Trinity Hotel",
    introHeading: "September: Big sound, warm tea and Pujo feelings",
    introBody:
      "One month, two moods: very precise product films and very emotional Durga Puja storytelling.",
    highlights: [
      {
        id: "sep-relay-sonos",
        heading: "1. RELAY AUTOMATION: The Sonos film with 114K views",
        body: "Clean rooms, crisp sound and a Sonos 5.1 setup that made our own speakers feel bad. Made for architects and homeowners.",
        metric: "114K views · High-intent showroom inquiries",
        instagramUrl: "https://www.instagram.com/relay_automation/reel/DUFWI9Ok1M_/",
      },
      {
        id: "sep-trinity-reel",
        heading: "2. TRINITY HOTEL & BANQUET: Take the vertical tour",
        body: "Banquet halls and guest suites, filmed for wedding planners and the families who'll have opinions.",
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
        heading: "3. NIDHI TEA: Shakti'r Golpo, a Durga Puja film",
        body: "Festive mornings, everyday strength and a cup of Nidhi Tea. Best watched with one in hand.",
        instagramUrl: "https://www.instagram.com/nidhitea.siliguri/reel/DehTh09jSuZ/",
      },
      {
        id: "sep-employee",
        heading: "4. EMPLOYEE OF THE MONTH: Ritika Bindal",
        body: "Our Business Manager ran two hospitality launches back to back and kept both on track. Take a bow, Ritika.",
        image: {
          src: "/images/team/team-member-glasses.jpg",
          alt: "Ritika Bindal, Business Manager at Stratwings",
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
      "Rainy hills for Summit, 84% sold for CP Real Estate and glasses smarter than us.",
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
    introHeading: "August: Rain, real estate and Ray-Bans",
    introBody:
      "Everyone else hid from the rain. We filmed it. We also launched smart glasses and helped sell some very nice homes.",
    highlights: [
      {
        id: "aug-summit",
        heading: "1. SUMMIT HOTELS & RESORTS: Come for the rain",
        body: "Monsoon is meant to be the quiet season. We made Darjeeling and Gangtok's misty balconies the reason to go, and midweek rooms stayed busy.",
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
        heading: "2. CP REAL ESTATE: CP Greens hits 84% sold",
        body: "Walkthrough Reels plus a simple WhatsApp form for site visits. Families came every week to see the 3 and 4 BHK homes on Sevoke Road.",
        metric: "84% inventory sold · High-intent site visits",
        instagramUrl: "https://www.instagram.com/cprealestate.in/reel/Darja__iprP/",
      },
      {
        id: "aug-specsbunker-meta",
        heading: "3. SPECSBUNKER × RAY-BAN META: Glasses that do more than glasses",
        body: "Quick lights, clean moves and one very clever pair of Ray-Bans, for anyone who reads the spec sheet first.",
        metric: "17.2K views · Strong in-store demo bookings",
        instagramUrl: "https://www.instagram.com/specsbunker/reel/DKj1mrpPil9/",
      },
      {
        id: "aug-studio-crew",
        heading: "4. LIFE AT STRATWINGS: Dressed up and showing off",
        body: "Between shoots we had ethnic day, a few honest creative reviews and our quarterly showreel screening.",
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
      "Holograms on SF Road, a sold-out qawwali night and websites that don't keep you waiting.",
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
    introHeading: "July: Holograms, qawwali and quick websites",
    introBody:
      "We put a hologram on a restaurant, filmed a concert and shipped fast new websites. A normal July, then.",
    highlights: [
      {
        id: "jul-kari-leaf",
        heading: "1. KARI LEAF SILIGURI: The dosa place with a hologram",
        body: "CGI outside, real kitchen action inside. SF Road's South Indian spot gave people something to talk about, and something to eat while they did.",
        metric: "13.1K views · Strong weekend table traffic",
        instagramUrl: "https://www.instagram.com/karileaf_slg/reel/DGzpTmNM0TH/",
      },
      {
        id: "jul-sagar",
        heading: "2. TIFFINS BY SAGAR: Tastes like home",
        body: "Homestyle meals, fast-cut dining Reels and a Freedom Run 2026 film. Siliguri families know the name, and we keep reminding them.",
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
        heading: "3. VEDA'S EVENTS: Sagar Wali Qawwali",
        body: "Teasers before, creators during and a recap film the same week, from The Cindrella Hotel, Siliguri.",
        metric: "21.4K views · Sold-out live evening",
        instagramUrl: "https://www.instagram.com/vedaseventslg/reel/DEHGjiVIK0Q/",
      },
      {
        id: "jul-web-craft",
        heading: "4. WEB & TECH: New websites, no waiting",
        body: "New Next.js sites for hotels and partners, with local SEO built in and a WhatsApp button exactly where your thumb is.",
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
      "A film that tells you to breathe, cricket with special effects and a summer at Grand Casa.",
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
    introHeading: "June: Deep breaths and big sixes",
    introBody:
      "A calm film in the hills, a loud one on the cricket turf, and fintech and hotel work in between.",
    highlights: [
      {
        id: "jun-istana",
        heading: "1. ISTANA RESORT & SPA: 'To Breathe'",
        body: "A slow, quiet film for Istana by Sagar. It asks you to put the phone down, which is brave for an Instagram post.",
        instagramUrl: "https://www.instagram.com/stratwings/reel/DWdgtcpCEqQ/",
      },
      {
        id: "jun-grand-casa-summer",
        heading: "2. THE GRAND CASA: Summer, sorted",
        body: "Suites, dinners and weekend plans in vertical video, with bookings going straight to the hotel.",
        video: {
          id: "nutshell-jun-grand-casa",
          title: "The Grand Casa: Where Every Stay Feels Special",
          src: "/videos/grand-casa/grand-casa-tour-reel.mp4",
          poster: "/images/cases/grand-casa-tour-reel-poster.jpg",
          aspect: "9/16",
        },
        caseStudyHref: "/work/grand-casa",
        caseStudyLabel: "View Grand Casa Work",
      },
      {
        id: "jun-spl-vfx",
        heading: "3. SILIGURI PREMIER LEAGUE: Cricket, but make it VFX",
        body: "Turf cricket with special effects and a registration countdown. More than 100 local teams signed up.",
        metric: "13.2K views · 100+ teams registered",
        instagramUrl: "https://www.instagram.com/siliguripremierleague/reel/DHdczVzhruO/",
      },
      {
        id: "jun-studio-daylight",
        heading: "4. BEHIND THE SCENES: We needed more desks",
        body: "More edit suites, better sound and bigger strategy teams, so your work comes back faster.",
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

