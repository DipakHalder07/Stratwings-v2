import type { IndustrySlug, MediaAsset, VideoAsset } from "./common";

export interface MonthlyUpdate {
  month: string;
  displayMonth: string;
  announcementText: string;
  journalSlug: string;
  isSampleData: boolean;
  employeeOfTheMonth: {
    name: string;
    role: string;
    office: "Siliguri" | "Bangalore";
    photo: MediaAsset;
    citation: string;
  };
  bestPostOfTheMonth: {
    clientName: string;
    clientSlug: string;
    title: string;
    image: MediaAsset;
    metric: string;
    instagramUrl: string;
  };
  topReelOfTheMonth: {
    clientName: string;
    clientSlug: string;
    video: VideoAsset;
    views: string;
  };
  clientOfTheMonth: {
    name: string;
    slug: string;
    industry: IndustrySlug;
    cover: MediaAsset;
    highlight: string;
  };
}

