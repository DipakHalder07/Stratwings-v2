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
    name: "Binay Kedia",
    role: "Performance Marketer & AI Specialist",
    office: "Siliguri",
    dateLabel: "Performance & AI",
    note: "Scales Meta & Google acquisition funnels alongside AI-assisted campaign workflows from our Siliguri studio.",
  },
  {
    id: "joiner-2",
    kind: "new-joiner",
    name: "Salas Barman",
    role: "Editor & Motion Designer",
    office: "Siliguri",
    dateLabel: "Creative & Reels",
    note: "Brings kinetic typography, beat-matched hospitality cuts, and snappy motion design to every campaign drop.",
  },
  {
    id: "anniv-1",
    kind: "anniversary",
    name: "Alankrita Biswas",
    role: "Graphic Designer",
    office: "Siliguri",
    dateLabel: "Creative & Design",
    note: "Shapes festive campaigns, restaurant visuals, and unmistakable brand identities across our client roster.",
  },
  {
    id: "anniv-2",
    kind: "anniversary",
    name: "Dipak Halder",
    role: "Web Developer",
    office: "Siliguri",
    dateLabel: "Engineering & Web",
    note: "Builds fast, conversion-focused Next.js and modern web experiences engineered for speed and clarity.",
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

export const ONE_YEAR_PARTY_GALLERY: MediaAsset[] = [
  {
    src: "/images/team/one-year-team.jpg",
    alt: "The Stratwings team at the 1 year party",
    width: 1800,
    height: 1200,
    caption: "The whole team",
  },
  {
    src: "/images/team/one-year-cake.jpg",
    alt: "The Stratwings team cutting the 1 year cake",
    width: 1800,
    height: 1200,
    caption: "Cutting the cake",
  },
  {
    src: "/images/team/one-year-award.jpg",
    alt: "A teammate receiving an award from the founders",
    width: 1800,
    height: 1200,
    caption: "Team awards",
  },
  {
    src: "/images/team/one-year-cheer.jpg",
    alt: "The Stratwings team cheering beside the cake",
    width: 1800,
    height: 1200,
    caption: "One year done",
  },
  {
    src: "/images/team/one-year-friends.jpg",
    alt: "Stratwings teammates posing together at the party",
    width: 1800,
    height: 1200,
    caption: "Party mode",
  },
  {
    src: "/images/team/one-year-pose.jpg",
    alt: "Stratwings teammates striking a pose at the party",
    width: 1800,
    height: 1200,
    caption: "Strike a pose",
  },
];

export const OFFICE_AND_EVENT_GALLERY: MediaAsset[] = [
  {
    src: "/images/cases/shree-shyam-reel-2.jpg",
    alt: "In-store shoot at Shree Shyam Sweets",
    width: 1280,
    height: 720,
    caption: "Shree Shyam Sweets: In-store shoot",
  },
  {
    src: "/images/cases/specsbunker-film-1.jpg",
    alt: "SpecsBunker Diwali festive family storytelling film set",
    width: 1276,
    height: 720,
    caption: "SpecsBunker: Festive commercial production",
  },
  {
    src: "/images/cases/nsj-showroom-film-poster.jpg",
    alt: "NS Jewellers showroom film shoot",
    width: 1280,
    height: 720,
    caption: "NS Jewellers: Showroom film",
  },
  {
    src: "/images/cases/gokul-store-table.jpg",
    alt: "In-store friend-group commercial shoot at Gokul Fresh Siliguri",
    width: 1276,
    height: 718,
    caption: "Gokul Fresh Siliguri commercial film shoot",
  },
];

