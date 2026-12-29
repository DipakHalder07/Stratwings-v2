import type { MediaAsset } from "@/types/common";

export interface PeopleMilestone {
  id: string;
  kind: "new-joiner" | "anniversary";
  name: string;
  role: string;
  office: "Siliguri";
  dateLabel: string;
  note: string;
}

export const PEOPLE_MILESTONES: PeopleMilestone[] = [
  {
    id: "joiner-1",
    kind: "new-joiner",
    name: "Siddharth Verma",
    role: "Performance Media Specialist",
    office: "Siliguri",
    dateLabel: "Joined Nov 2026",
    note: "Brings D2C Meta scaling playbooks and Google Performance Max testing frameworks to our Siliguri studio.",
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
    office: "Siliguri",
    dateLabel: "1 Year at Stratwings",
    note: "Shipped 14 blazing-fast Next.js & Shopify launches with 90+ mobile Lighthouse targets.",
  },
];

export const TEAM_GROUP_PHOTO: MediaAsset = {
  src: "/images/team/stratwings-team-group.jpg",
  alt: "The Stratwings team gathered together in festive studio attire",
  width: 728,
  height: 570,
  caption: "The Stratwings squad celebrating together at our studio",
  objectPosition: "top",
};

export const OFFICE_AND_EVENT_GALLERY: MediaAsset[] = [
  {
    src: "/images/real/chalsa-forest-location.jpg",
    alt: "Stratwings production crew on location shooting commercial hospitality cinema",
    width: 1600,
    height: 672,
    caption: "On location: Resort and commercial cinema production",
  },
  {
    src: "/images/cases/specsbunker-film-1.jpg",
    alt: "SpecsBunker Diwali festive family storytelling film set",
    width: 1276,
    height: 720,
    caption: "SpecsBunker: Festive commercial production",
  },
  {
    src: "/images/real/grand-casa-rooftop.jpg",
    alt: "Rooftop hospitality commercial production at Grand Casa Siliguri",
    width: 1400,
    height: 934,
    caption: "Grand Casa rooftop evening shoot in Siliguri",
  },
  {
    src: "/images/cases/gokul-store-table.jpg",
    alt: "In-store friend-group commercial shoot at Gokul Fresh Siliguri",
    width: 1276,
    height: 718,
    caption: "Gokul Fresh Siliguri commercial film shoot",
  },
];

