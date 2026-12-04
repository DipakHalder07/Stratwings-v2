import type { ServiceSlug } from "./common";

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceDetail {
  slug: ServiceSlug;
  index: string;
  title: string;
  shortTitle: string;
  shortSummary: string;
  heroHeadline: string;
  overview: string;
  startingPriceLabel: string;
  deliverables: string[];
  processSteps: ServiceProcessStep[];
  faqs: ServiceFaq[];
  relatedClientSlugs: string[];
  tags: string[];
}

