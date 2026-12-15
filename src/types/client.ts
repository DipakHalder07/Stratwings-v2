import type { IndustrySlug, MediaAsset, ServiceSlug, VideoAsset } from "./common";

export interface ClientPost {
  id: string;
  title: string;
  image: MediaAsset;
  reach: string;
  likes: string;
  saves: string;
  instagramUrl: string;
  format: "carousel" | "static" | "graphic";
}

export interface ClientStory {
  id: string;
  label: string;
  media: MediaAsset;
  videoUrl?: string;
  instagramUrl?: string;
  kind: "story" | "highlight";
}

export interface BeforeAfterMetric {
  label: string;
  beforeValue: number;
  afterValue: number;
  unit: string;
  beforeDisplay: string;
  afterDisplay: string;
}

export interface ClientCampaign {
  title: string;
  period: string;
  objective: string;
  offer?: string;
  outcome: string;
}

export interface ClientCaseStudy {
  slug: string;
  name: string;
  location: string;
  industry: IndustrySlug;
  industryLabel: string;
  services: ServiceSlug[];
  featuredOnHome: boolean;
  isSampleData: boolean;
  logoText: string;
  logoSubtext?: string;
  accentHex: string;
  coverImage: MediaAsset;
  headlineResult: string;
  keyStat: {
    value: string;
    label: string;
  };
  brief: string;
  challenge: string;
  approach: string;
  bestPosts: ClientPost[];
  reels: VideoAsset[];
  /** Additional 16:9 commercial films produced beyond the primary hero documentaryVideo */
  commercialFilms?: VideoAsset[];
  documentaryVideo?: VideoAsset;
  /** Optional multi-slide Instagram campaign carousel featured on the client case study page */
  campaignCarousel?: {
    title: string;
    subtitle?: string;
    instagramUrl?: string;
    slides: MediaAsset[];
  };
  campaignCarousels?: Array<{
    title: string;
    subtitle?: string;
    instagramUrl?: string;
    slides: MediaAsset[];
  }>;
  stories: ClientStory[];
  photoshootGallery: MediaAsset[];
  brandingWork?: {
    summary: string;
    palette: string[];
    typographyNote: string;
    deliverables: MediaAsset[];
  };
  campaigns: ClientCampaign[];
  results: {
    counters: Array<{
      value: number;
      prefix?: string;
      suffix: string;
      decimals?: number;
      label: string;
    }>;
    beforeAfter: BeforeAfterMetric[];
  };
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
  caseStudyPdfUrl?: string;
}

