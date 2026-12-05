"use client";

import type { ClientCaseStudy } from "@/types/client";
import {
  HorizontalCardSlider,
  type SliderCardItem,
} from "@/components/shared/HorizontalCardSlider";

interface CaseStudySliderSectionProps {
  clients: ClientCaseStudy[];
}

export function CaseStudySliderSection({ clients }: CaseStudySliderSectionProps) {
  const items: SliderCardItem[] = clients.map((client) => ({
    id: client.slug,
    image: client.coverImage,
    heading: client.headlineResult,
    description: client.brief,
    metricValue: client.keyStat.value,
    metricLabel: `${client.name} · ${client.keyStat.label}`,
    href: `/work/${client.slug}`,
    ctaAriaLabel: `Read ${client.name} case study`,
  }));

  return (
    <HorizontalCardSlider
      title="Work measured in footfall, bookings & reach."
      description="Scroll through featured partnerships across hospitality, nightlife, bridal, and tech."
      items={items}
      footerLinkLabel="View Full Portfolio"
      footerLinkHref="/work"
      prevAriaLabel="Previous case study"
      nextAriaLabel="Next case study"
      dotsAriaLabel="Case study slide indicators"
      dotItemPrefix="Go to case study"
    />
  );
}
