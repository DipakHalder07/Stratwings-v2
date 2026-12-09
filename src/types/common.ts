export type IndustrySlug =
  | "restaurants-cafes"
  | "hotels-resorts"
  | "fashion-bridal"
  | "nightlife-events"
  | "real-estate"
  | "education"
  | "healthcare"
  | "ecommerce"
  | "local-business";

export type ServiceSlug =
  | "social-media-marketing"
  | "website-design-development"
  | "seo"
  | "paid-ads-ppc"
  | "branding-identity"
  | "content-marketing"
  | "email-marketing-automation"
  | "analytics-reporting";

export interface MediaAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  objectPosition?: "top" | "center" | "bottom";
}

export interface VideoAsset {
  id: string;
  title: string;
  url: string;
  provider: "youtube" | "vimeo" | "mp4";
  poster: MediaAsset;
  duration?: string;
  viewsLabel?: string;
  instagramUrl?: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
  badge?: string;
}

export interface OfficeLocation {
  id: string;
  city: string;
  label: string;
  addressLine1: string;
  addressLine2: string;
  cityStateZip: string;
  phone: string;
  mapsQueryUrl: string;
  mapsEmbedUrl: string;
}

export interface SocialLinkItem {
  platform: "instagram" | "facebook" | "linkedin" | "whatsapp";
  label: string;
  handle: string;
  href: string;
}

