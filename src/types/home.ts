import type { IndustrySlug, MediaAsset, VideoAsset } from "./common";

export interface AgencyStat {
  id: string;
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
  isSampleData: boolean;
}

export interface IndustryItem {
  slug: IndustrySlug;
  name: string;
  shortTagline: string;
  sampleClientCount: number;
}

export interface TestimonialItem {
  id: string;
  kind: "text" | "video";
  quote: string;
  author: string;
  role: string;
  company: string;
  industry: string;
  metricBadge: string;
  isSampleData: boolean;
  video?: VideoAsset;
}

export interface JournalPostSummary {
  slug: string;
  title: string;
  excerpt: string;
  category: "Month in a Nutshell" | "Strategy" | "Social Media" | "SEO & Web" | "Branding";
  publishedAt: string;
  displayDate: string;
  readingTime: string;
  featured?: boolean;
  coverImage: MediaAsset;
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

