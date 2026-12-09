import type { MediaAsset } from "@/types/common";

export interface AgencyValue {
  index: string;
  title: string;
  description: string;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
}

export interface PeopleMilestone {
  id: string;
  kind: "new-joiner" | "anniversary";
  name: string;
  role: string;
  office: "Siliguri" | "Bangalore";
  dateLabel: string;
  note: string;
}

// TODO: Verify timeline dates, office photos, new joiners, and anniversaries before publishing.
export const AGENCY_VALUES: AgencyValue[] = [
  {
    index: "01",
    title: "Revenue Over Vanity",
    description:
      "Views are only step one. Every reel, carousel, landing page, and ad set is anchored to booked tables, inquiries, store visits, or sales.",
  },
  {
    index: "02",
    title: "Studio-Grade Craft at Internet Speed",
    description:
      "We shoot Friday night events and cut sharp vertical edits by Tuesday, refusing to trade taste for speed or speed for taste.",
  },
  {
    index: "03",
    title: "Senior Attention, Zero Bloated Layers",
    description:
      "Founders speak directly with the strategists, editors, and engineers shipping their work, never passed down a game of agency telephone.",
  },
  {
    index: "04",
    title: "Radical Measurement Transparency",
    description:
      "You own every ad account, pixel, domain, and dashboard from day one. When something underperforms, we tell you first and iterate fast.",
  },
];

export const AGENCY_TIMELINE: TimelineMilestone[] = [
  {
    year: "2023",
    title: "Four Freelancers, One Shared Obsession",
    description:
      "Stratwings launched in Siliguri when four multidisciplinary freelancers united to give regional hospitality and retail brands metro-agency creative quality.",
  },
  {
    year: "2024",
    title: "In-House Reels Production & Web Engineering",
    description:
      "Built dedicated camera, editing, branding, and web squads, delivering flagship campaigns for Grand Casa, Anuraaga, Zoctor, and EngineerDekho.",
  },
  {
    year: "2025",
    title: "Expanding to Bangalore",
    description:
      "Opened our Bengaluru office along Kanakapura Road to deepen performance media, D2C e-commerce, and technical SEO partnerships across South India.",
  },
  {
    year: "2026",
    title: "Full-Funnel Creative + Media + Tech Partner",
    description:
      "20+ specialists operating across Siliguri and Bangalore, pairing studio storytelling with Next.js platforms, WhatsApp CRM, and transparent analytics.",
  },
];

export const PEOPLE_MILESTONES: PeopleMilestone[] = [
  {
    id: "joiner-1",
    kind: "new-joiner",
    name: "Siddharth Verma",
    role: "Performance Media Specialist",
    office: "Bangalore",
    dateLabel: "Joined Nov 2026",
    note: "Brings D2C Meta scaling playbooks and Google Performance Max testing frameworks to our Bengaluru desk.",
  },
  {
    id: "joiner-2",
    kind: "new-joiner",
    name: "Tanya Roy",
    role: "Motion & Reels Editor",
    office: "Siliguri",
    dateLabel: "Joined Oct 2026",
    note: "Obsessed with sound design, beat-matched hospitality cuts, and snappy typography hooks.",
  },
  {
    id: "anniv-1",
    kind: "anniversary",
    name: "Ananya Bose",
    role: "Brand & Editorial Design Lead",
    office: "Siliguri",
    dateLabel: "2 Years at Stratwings",
    note: "Two years of shaping bridal lookbooks, restaurant menus, and unmistakably bold visual systems.",
  },
  {
    id: "anniv-2",
    kind: "anniversary",
    name: "Rohan Nair",
    role: "Lead Full-Stack Web Engineer",
    office: "Bangalore",
    dateLabel: "1 Year at Stratwings",
    note: "Shipped 14 blazing-fast Next.js & Shopify launches with 90+ mobile Lighthouse targets.",
  },
];

export const OFFICE_AND_EVENT_GALLERY: MediaAsset[] = [
  {
    src: "/images/team/stratwings-team-group.jpg",
    alt: "The Stratwings team gathered together in festive studio attire",
    width: 728,
    height: 570,
    caption: "The Stratwings squad celebrating together at our studio",
    objectPosition: "top",
  },
  {
    src: "/images/placeholders/studio-editorial.jpg",
    alt: "Siliguri creative strategy and brand design desk",
    width: 1200,
    height: 900,
    caption: "Siliguri Studio: Brand systems & lookbook review table",
  },
  {
    src: "/images/placeholders/showreel-poster.jpg",
    alt: "Stratwings film crew lighting a hospitality commercial set",
    width: 1600,
    height: 900,
    caption: "On-location production day: hospitality brand film shoot",
  },
  {
    src: "/images/placeholders/case-kolkata-odyssey.jpg",
    alt: "Live event coverage and open-stage production crew",
    width: 1600,
    height: 900,
    caption: "Live event production & same-night social war room",
  },
  {
    src: "/images/placeholders/case-grand-casa.jpg",
    alt: "Twilight shoot location in the Darjeeling foothills",
    width: 1600,
    height: 900,
    caption: "Blue-hour hospitality shoot on location near Siliguri",
  },
];

