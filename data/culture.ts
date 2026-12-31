import type { MediaAsset, VideoAsset } from "@/types/common";

export interface BehindTheShootItem {
  id: string;
  title: string;
  tag: string;
  ctaLabel: string;
  video: VideoAsset;
}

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
    note: "Runs Meta and Google campaigns with a little help from AI.",
  },
  {
    id: "joiner-2",
    kind: "new-joiner",
    name: "Salas Barman",
    role: "Editor & Motion Designer",
    office: "Siliguri",
    dateLabel: "Creative & Reels",
    note: "Makes type move, cuts land on the beat and Reels hard to skip.",
  },
  {
    id: "anniv-1",
    kind: "anniversary",
    name: "Alankrita Biswas",
    role: "Graphic Designer",
    office: "Siliguri",
    dateLabel: "Creative & Design",
    note: "Designs festive campaigns, restaurant visuals and brands you recognise at a glance.",
  },
  {
    id: "anniv-2",
    kind: "anniversary",
    name: "Dipak Halder",
    role: "Web Developer",
    office: "Siliguri",
    dateLabel: "Engineering & Web",
    note: "Built the page you're reading. Will notice if you zoom in.",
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

export const BEHIND_THE_SHOOT_VIDEOS: BehindTheShootItem[] = [
  {
    id: "bts-set-lighting",
    title: "Lighting the Set",
    tag: "behindtheshoot",
    ctaLabel: "Watch BTS",
    video: {
      id: "bts-set-lighting",
      title: "Lighting the Set — Studio Rig & Softbox Reveal",
      provider: "mp4",
      url: "/videos/bts/bts-set-lighting.mp4",
      poster: {
        src: "/images/bts/bts-set-lighting.jpg",
        alt: "Stratwings film crew framing a festive shoot under overhead softbox and volumetric studio lights",
        width: 720,
        height: 1280,
      },
      duration: "0:08",
    },
  },
  {
    id: "bts-camera-monitor",
    title: "Live on the Monitor",
    tag: "behindtheshoot",
    ctaLabel: "Watch BTS",
    video: {
      id: "bts-camera-monitor",
      title: "Live on the Monitor — Real-Time Cinema Playback",
      provider: "mp4",
      url: "/videos/bts/bts-camera-monitor.mp4",
      poster: {
        src: "/images/bts/bts-camera-monitor.jpg",
        alt: "Camera monitor playing back a golden-lit festive dhunuchi dance take on set",
        width: 1280,
        height: 720,
      },
      duration: "0:12",
    },
  },
  {
    id: "bts-gimbal-dhunuchi",
    title: "Tracking the Take",
    tag: "behindtheshoot",
    ctaLabel: "Watch BTS",
    video: {
      id: "bts-gimbal-dhunuchi",
      title: "Tracking the Take — Low-Angle Gimbal Choreography",
      provider: "mp4",
      url: "/videos/bts/bts-gimbal-dhunuchi.mp4",
      poster: {
        src: "/images/bts/bts-gimbal-dhunuchi.jpg",
        alt: "Cinematographer tracking a festive dhunuchi dancer on a handheld gimbal through warm haze",
        width: 720,
        height: 1280,
      },
      duration: "0:12",
    },
  },
  {
    id: "bts-low-angle-take",
    title: "Into the Final Frame",
    tag: "behindtheshoot",
    ctaLabel: "Watch BTS",
    video: {
      id: "bts-low-angle-take",
      title: "Into the Final Frame — Volumetric Haze & Floor Move",
      provider: "mp4",
      url: "/videos/bts/bts-low-angle-take.mp4",
      poster: {
        src: "/images/bts/bts-low-angle-take.jpg",
        alt: "Low-angle gimbal move capturing a seated festive dance shot through studio sunbeams",
        width: 720,
        height: 1280,
      },
      duration: "0:16",
    },
  },
];

