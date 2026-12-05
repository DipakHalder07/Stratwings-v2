"use client";

import type { ServiceDetail } from "@/types/service";
import {
  HorizontalCardSlider,
  type SliderCardItem,
} from "@/components/shared/HorizontalCardSlider";

interface ServicesSectionProps {
  services: ServiceDetail[];
}

export function ServicesSection({ services }: ServicesSectionProps) {
  const items: SliderCardItem[] = services.map((service) => ({
    id: service.slug,
    image: service.coverImage,
    heading: service.title,
    description: service.shortSummary,
    metricValue: service.index,
    metricLabel: `${service.shortTitle} · ${service.tags.slice(0, 2).join(" · ")}`,
    href: `/services/${service.slug}`,
    ctaAriaLabel: `Explore ${service.title}`,
  }));

  return (
    <HorizontalCardSlider
      title="Eight growth disciplines. One integrated squad."
      description="Scroll through each capability to inspect outcomes, deliverables, and how every channel plugs into your funnel."
      items={items}
      footerLinkLabel="View All Services"
      footerLinkHref="/services"
      prevAriaLabel="Previous service"
      nextAriaLabel="Next service"
      dotsAriaLabel="Service slide indicators"
      dotItemPrefix="Go to service"
    />
  );
}
