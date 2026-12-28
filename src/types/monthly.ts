import type { MediaAsset } from "./common";

export interface MonthlyUpdate {
  month: string;
  displayMonth: string;
  announcementText: string;
  journalSlug: string;
  isSampleData: boolean;
  employeeOfTheMonth: {
    name: string;
    role: string;
    office: "Siliguri";
    photo: MediaAsset;
    citation: string;
  };
}
