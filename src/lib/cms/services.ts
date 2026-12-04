import { SERVICES } from "@data/services";
import type { ServiceSlug } from "@/types/common";
import type { ServiceDetail } from "@/types/service";

/**
 * CMS-agnostic Service repository.
 * To migrate to Sanity later, swap the body of these functions with GROQ queries
 * without touching any page or UI component.
 */
export async function getAllServices(): Promise<ServiceDetail[]> {
  return SERVICES;
}

export async function getServiceBySlug(slug: string): Promise<ServiceDetail | undefined> {
  return SERVICES.find((service) => service.slug === (slug as ServiceSlug));
}

export async function getServiceSlugs(): Promise<ServiceSlug[]> {
  return SERVICES.map((service) => service.slug);
}

