"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw, SlidersHorizontal } from "lucide-react";
import type { ClientCaseStudy } from "@/types/client";
import type { IndustryItem } from "@/types/home";
import type { ServiceDetail } from "@/types/service";
import type { IndustrySlug, ServiceSlug } from "@/types/common";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { FilterTabs } from "@/components/shared/FilterTabs";
import { cn } from "@/lib/utils";

interface PortfolioExplorerProps {
  clients: ClientCaseStudy[];
  industries: IndustryItem[];
  services: ServiceDetail[];
}

export function PortfolioExplorer({
  clients,
  industries,
  services,
}: PortfolioExplorerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeIndustry = (searchParams.get("industry") || "all") as IndustrySlug | "all";
  const activeService = (searchParams.get("service") || "all") as ServiceSlug | "all";

  const serviceTitleMap = React.useMemo(
    () => new Map(services.map((s) => [s.slug, s.shortTitle])),
    [services]
  );

  const industryOptions = React.useMemo(() => {
    const counts = new Map<string, number>();
    clients.forEach((c) => {
      counts.set(c.industry, (counts.get(c.industry) ?? 0) + 1);
    });
    return [
      { value: "all", label: "All Industries", count: clients.length },
      ...industries.map((ind) => ({
        value: ind.slug,
        label: ind.name,
        count: counts.get(ind.slug) ?? 0,
      })),
    ];
  }, [clients, industries]);

  const filteredClients = React.useMemo(() => {
    return clients.filter((client) => {
      const matchIndustry = activeIndustry === "all" || client.industry === activeIndustry;
      const matchService =
        activeService === "all" || client.services.includes(activeService);
      return matchIndustry && matchService;
    });
  }, [clients, activeIndustry, activeService]);

  const updateServiceFilter = (nextService: ServiceSlug | "all") => {
    const params = new URLSearchParams(searchParams.toString());
    if (nextService === "all") {
      params.delete("service");
    } else {
      params.set("service", nextService);
    }
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const resetAllFilters = () => {
    router.replace(pathname, { scroll: false });
  };

  const hasActiveFilter = activeIndustry !== "all" || activeService !== "all";
  const activeIndustryName =
    industries.find((i) => i.slug === activeIndustry)?.name ?? "this category";

  return (
    <div className="space-y-10">
      {/* Unboxed Editorial Filter Bar */}
      <div data-gsap-hero-fade className="space-y-5">
        <div>
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="type-eyebrow inline-flex items-center gap-2 text-ink-muted">
              <SlidersHorizontal className="h-3.5 w-3.5 text-accent-ink" aria-hidden="true" />
              Industry
            </span>
            {hasActiveFilter ? (
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-ink hover:underline cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reset filters
              </button>
            ) : null}
          </div>

          <FilterTabs
            options={industryOptions}
            queryParam="industry"
            defaultValue="all"
            layoutId="work-industry-tabs"
            ariaLabel="Filter portfolio by industry"
          />
        </div>

        {/* Service secondary filter chips */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="type-eyebrow mr-1 text-ink-muted">Capability:</span>
          <div
            role="group"
            aria-label="Filter portfolio by service"
            className="flex w-full items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar sm:w-auto sm:flex-wrap sm:overflow-visible sm:pb-0"
          >
            <button
              type="button"
              aria-pressed={activeService === "all"}
              onClick={() => updateServiceFilter("all")}
              className={cn(
                "shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                activeService === "all"
                  ? "bg-ink text-on-dark"
                  : "border border-line bg-surface text-ink-secondary hover:border-ink hover:text-ink"
              )}
            >
              All Services
            </button>

            {services.map((service) => {
              const isSelected = activeService === service.slug;
              return (
                <button
                  key={service.slug}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() =>
                    updateServiceFilter(isSelected ? "all" : service.slug)
                  }
                  className={cn(
                    "shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                    isSelected
                      ? "bg-ink text-on-dark font-semibold"
                      : "border border-line bg-surface text-ink-secondary hover:border-ink hover:text-ink"
                  )}
                >
                  {service.shortTitle}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results count strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-6 text-sm text-ink-secondary">
        <p>
          Showing{" "}
          <strong className="font-semibold text-ink tabular-nums">
            {filteredClients.length}
          </strong>{" "}
          {filteredClients.length === 1 ? "case study" : "case studies"}
          {activeIndustry !== "all" ? ` in ${activeIndustryName}` : ""}
          {activeService !== "all"
            ? ` · ${serviceTitleMap.get(activeService) ?? activeService}`
            : ""}
        </p>
        <Badge variant="sample" size="sm">
          Seeded Sample Metrics (TODO: verify with clients)
        </Badge>
      </div>

      {/* Borderless Editorial 3-Column Showcase Grid */}
      {filteredClients.length > 0 ? (
        <motion.div
          layout
          data-gsap-stagger-group
          className="grid gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredClients.map((client, idx) => (
              <motion.article
                key={client.slug}
                data-gsap-stagger-item
                layout
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col"
              >
                <Link
                  href={`/work/${client.slug}`}
                  data-cursor="view"
                  className="relative block aspect-[16/10] w-full overflow-hidden rounded-2xl bg-dark"
                >
                  <Image
                    src={client.coverImage.src}
                    alt={client.coverImage.alt}
                    width={client.coverImage.width}
                    height={client.coverImage.height}
                    loading={idx < 3 ? "eager" : "lazy"}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark/65 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                  />

                  <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-end justify-between gap-2">
                    <span className="rounded-full bg-dark/75 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                      {client.industryLabel}
                    </span>
                    <span className="rounded-full bg-accent px-3 py-1 font-display text-xs font-extrabold text-ink">
                      {client.keyStat.value}
                    </span>
                  </div>
                </Link>

                <div className="mt-4 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        href={`/work/${client.slug}`}
                        className="font-display text-base font-bold tracking-tight text-ink transition-colors group-hover:text-accent-ink"
                      >
                        {client.logoText}
                      </Link>
                      <span className="text-xs text-ink-muted">{client.location}</span>
                    </div>

                    <Link href={`/work/${client.slug}`} className="mt-1.5 block">
                      <h2 className="text-[15px] font-medium leading-snug text-ink-secondary transition-colors group-hover:text-ink">
                        {client.headlineResult}
                      </h2>
                    </Link>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between gap-2 pt-1">
                    <div className="flex flex-wrap gap-1.5">
                      {client.services.slice(0, 2).map((slug) => (
                        <span
                          key={slug}
                          className="text-[11px] font-medium text-ink-muted"
                        >
                          {serviceTitleMap.get(slug) ?? slug}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/work/${client.slug}`}
                      aria-label={`View ${client.name} case study`}
                      className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-ink transition-colors group-hover:text-accent-ink"
                    >
                      <span>View</span>
                      <ElongatedArrow />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        /* Helpful editorial empty state for industries without a public seeded case study yet */
        <div className="rounded-3xl border border-line bg-surface p-8 text-center sm:p-14">
          <Badge variant="accentSoft">Private Portfolio Available</Badge>
          <h2 className="type-display-3 mt-4 text-ink">
            No public case studies published for {activeIndustryName} yet.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink-secondary">
            Several of our client campaigns across Real Estate, Healthcare, Education, and
            E-commerce are shared privately under NDA—or we can walk you through relevant
            benchmarks on a quick call.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button type="button" variant="outline" size="md" onClick={resetAllFilters}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Show All Case Studies</span>
            </Button>
            <Button asChild variant="primary" size="md">
              <Link
                href={
                  activeIndustry !== "all"
                    ? `/contact?industry=${activeIndustry}`
                    : "/contact"
                }
              >
                <span>Request Private Deck</span>
                <ElongatedArrow />
              </Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

