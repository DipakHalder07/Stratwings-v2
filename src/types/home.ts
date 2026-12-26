import type { IndustrySlug, MediaAsset } from "./common";

export interface IndustryItem {
  slug: IndustrySlug;
  name: string;
  shortTagline: string;
  sampleClientCount: number;
}

export interface JournalPostSummary {
  slug: string;
  title: string;
  excerpt: string;
  category: "Strategy" | "Social Media" | "SEO & Web" | "Branding";
  publishedAt: string;
  displayDate: string;
  readingTime: string;
  featured?: boolean;
  coverImage: MediaAsset;
  banner: { heading: string; accentHex: string; position?: string };
}

export interface ClientLogoItem {
  id: string;
  name: string;
  subtitle: string;
  slug?: string;
  logoSrc: string;
  logoTone: "light-png" | "gold-png" | "white-png" | "paper-jpg" | "dark-badge";
  styleVariant: "editorial" | "serif" | "mono" | "bold";
}
