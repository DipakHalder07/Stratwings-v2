import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Download,
  MapPin,
  Quote,
  Sparkles,
} from "lucide-react";
import { getAllClients, getClientBySlug, getNextClient } from "@/lib/cms/clients";
import { getAllServices } from "@/lib/cms/services";
import { createPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/shared/JsonLd";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { ClientMediaShowcase } from "@/components/work/ClientMediaShowcase";
import { ClientGallerySection } from "@/components/work/ClientGallerySection";
import { ClientResultsSection } from "@/components/work/ClientResultsSection";
import { CtaBand } from "@/components/shared/CtaBand";
import { SectionHeading } from "@/components/shared/SectionHeading";

interface ClientPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const clients = await getAllClients();
  return clients.map((client) => ({ slug: client.slug }));
}

export async function generateMetadata({ params }: ClientPageProps): Promise<Metadata> {
  const { slug } = await params;
  const client = await getClientBySlug(slug);
  if (!client) {
    return createPageMetadata({
      title: "Case Study Not Found",
      description: "Requested Stratwings case study could not be found.",
      path: `/work/${slug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: `${client.name} Case Study — ${client.industryLabel}`,
    description: `${client.headlineResult}. ${client.brief}`,
    path: `/work/${client.slug}`,
  });
}

function ClientShowcaseSkeleton() {
  return (
    <div className="bg-canvas py-16">
      <div className="container-editorial space-y-8">
        <div className="h-6 w-36 rounded-full bg-subtle" />
        <div className="h-24 max-w-3xl rounded-2xl bg-subtle" />
        <div className="aspect-[16/9] w-full rounded-[2rem] bg-subtle" />
      </div>
    </div>
  );
}

async function ClientShowcaseContent({ params }: ClientPageProps) {
  const { slug } = await params;
  const [client, nextClient, services] = await Promise.all([
    getClientBySlug(slug),
    getNextClient(slug),
    getAllServices(),
  ]);

  if (!client) {
    notFound();
  }

  const serviceMap = new Map(services.map((s) => [s.slug, s]));

  return (
    <GsapPageReveal className="bg-canvas">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: client.name, path: `/work/${client.slug}` },
        ])}
      />
      {/* 1. Client Showcase Hero */}
      <section className="border-b border-line pt-10 pb-12 md:pt-14 md:pb-16">
        <div className="container-editorial">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to All Work</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accentSoft">{client.industryLabel}</Badge>
              {client.isSampleData ? (
                <Badge variant="sample" size="sm">
                  Sample Case Study Data (TODO: verify)
                </Badge>
              ) : null}
            </div>
          </div>

          <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink-secondary">
                <span className="font-display text-sm font-extrabold tracking-tight text-ink">
                  {client.logoText}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-accent-ink" aria-hidden="true" />
                  {client.location}
                </span>
              </div>

              <h1 className="type-hero mt-4 text-ink">
                <span className="block overflow-hidden pb-[0.06em]">
                  <span data-gsap-line className="block">
                    {client.headlineResult}
                  </span>
                </span>
              </h1>

              <div className="mt-5 flex flex-wrap gap-2">
                {client.services.map((svcSlug) => {
                  const svc = serviceMap.get(svcSlug);
                  return (
                    <Link
                      key={svcSlug}
                      href={`/services/${svcSlug}`}
                      className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-on-dark"
                    >
                      {svc?.title ?? svcSlug}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <div className="w-full rounded-2xl border border-line bg-surface p-5 lg:max-w-xs">
                <p className="type-eyebrow text-accent-ink">Headline Metric</p>
                <p className="mt-1 font-display text-4xl font-extrabold text-ink">
                  {client.keyStat.value}
                </p>
                <p className="mt-1 text-xs text-ink-secondary">{client.keyStat.label}</p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <Button asChild variant="primary" size="md">
                  <Link href={`/contact?industry=${client.industry}&ref=${client.slug}`}>
                    <span>Get a Similar Result</span>
                    <ElongatedArrow />
                  </Link>
                </Button>
                {client.caseStudyPdfUrl ? (
                  <Button asChild variant="outline" size="md">
                    <a href={client.caseStudyPdfUrl} download>
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>PDF Deck</span>
                    </a>
                  </Button>
                ) : null}
              </div>
            </div>
          </div>

          {/* Hero Full-Bleed Showcase Cover */}
          <div
            data-gsap-clip
            className="mt-10 overflow-hidden rounded-[2rem] border border-line bg-dark"
          >
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={client.coverImage.src}
                alt={client.coverImage.alt}
                width={client.coverImage.width}
                height={client.coverImage.height}
                priority
                sizes="(max-width: 1440px) 100vw, 1320px"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Brief, Challenge & Approach */}
      <section className="border-b border-line bg-surface py-16 md:py-22">
        <div className="container-editorial">
          <div data-gsap-stagger-group className="grid gap-6 lg:grid-cols-3">
            <div data-gsap-stagger-item className="rounded-2xl border border-line bg-canvas p-6 sm:p-7">
              <p className="type-eyebrow text-accent-ink">01 · The Brief</p>
              <h2 className="mt-2 font-display text-xl font-bold text-ink">
                Where the brand started
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {client.brief}
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-canvas p-6 sm:p-7">
              <p className="type-eyebrow text-accent-ink">02 · The Challenge</p>
              <h2 className="mt-2 font-display text-xl font-bold text-ink">
                What blocked growth
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {client.challenge}
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-dark p-6 text-on-dark sm:p-7">
              <p className="type-eyebrow text-accent">03 · Stratwings Approach</p>
              <h2 className="mt-2 font-display text-xl font-bold text-on-dark">
                How we solved it
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-on-dark-muted">
                {client.approach}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Filterable Media Showcase (All / Posts / Reels / Videos / Stories) */}
      <ClientMediaShowcase client={client} />

      {/* 4. Photoshoot Gallery (Masonry + Lightbox) */}
      <ClientGallerySection
        title={`Editorial Photoshoot — ${client.name}`}
        images={client.photoshootGallery}
      />

      {/* 5. Optional Branding Work Module */}
      {client.brandingWork ? (
        <section className="border-b border-line bg-canvas py-16 md:py-22">
          <div className="container-editorial">
            <SectionHeading
              eyebrow="Branding & Visual Identity"
              title={`Identity craft for ${client.name}`}
              description={client.brandingWork.summary}
              className="mb-10"
            />

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="rounded-2xl border border-line bg-surface p-6 lg:col-span-5">
                <p className="type-eyebrow text-ink-secondary">Brand Palette</p>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
                  {client.brandingWork.palette.map((hex) => (
                    <div
                      key={hex}
                      className="overflow-hidden rounded-xl border border-line bg-canvas"
                    >
                      <div
                        className="h-16 w-full"
                        style={{ backgroundColor: hex }}
                        aria-hidden="true"
                      />
                      <p className="px-3 py-2 font-mono text-xs font-semibold text-ink">
                        {hex}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 border-t border-line pt-5">
                  <p className="type-eyebrow text-ink-secondary">Typography Direction</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {client.brandingWork.typographyNote}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                {client.brandingWork.deliverables.map((asset, idx) => (
                  <div
                    key={`${asset.src}-${idx}`}
                    className="overflow-hidden rounded-2xl border border-line bg-surface"
                  >
                    <Image
                      src={asset.src}
                      alt={asset.alt}
                      width={asset.width}
                      height={asset.height}
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="aspect-[16/10] w-full object-cover"
                    />
                    {asset.caption ? (
                      <p className="p-4 text-xs font-medium text-ink-secondary">
                        {asset.caption}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* 6. Campaigns & Offers */}
      {client.campaigns.length > 0 ? (
        <section className="border-b border-line bg-surface py-16 md:py-22">
          <div className="container-editorial">
            <SectionHeading
              eyebrow="Campaigns & Offers"
              title="Seasonal pushes & performance sprints"
              className="mb-10"
            />

            <div className="grid gap-6 md:grid-cols-2">
              {client.campaigns.map((campaign) => (
                <article
                  key={campaign.title}
                  className="flex flex-col justify-between rounded-2xl border border-line bg-canvas p-6 sm:p-7"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="outline">{campaign.period}</Badge>
                      {campaign.offer ? (
                        <Badge variant="accentSoft">
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          Offer Hook
                        </Badge>
                      ) : null}
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-ink">
                      {campaign.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-secondary">
                      <strong className="font-semibold text-ink">Objective: </strong>
                      {campaign.objective}
                    </p>
                    {campaign.offer ? (
                      <p className="mt-2 text-sm text-ink-secondary">
                        <strong className="font-semibold text-ink">Offer: </strong>
                        {campaign.offer}
                      </p>
                    ) : null}
                  </div>

                  <div className="mt-5 border-t border-line pt-4">
                    <p className="text-sm font-semibold text-accent-ink">
                      Outcome: {campaign.outcome}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* 7. Results (Animated Counters + Before/After Visual Chart) */}
      <ClientResultsSection client={client} />

      {/* 8. Client Testimonial */}
      {client.testimonial ? (
        <section className="border-b border-line bg-surface py-16 md:py-20">
          <div className="container-editorial">
            <div className="mx-auto max-w-4xl rounded-3xl border border-line bg-canvas p-8 sm:p-12">
              <Quote className="h-8 w-8 text-accent/70" aria-hidden="true" />
              <blockquote className="mt-4 font-display text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-3xl">
                &ldquo;{client.testimonial.quote}&rdquo;
              </blockquote>
              <p className="mt-6 font-display text-base font-bold text-ink">
                {client.testimonial.author}
              </p>
              <p className="text-sm text-ink-secondary">{client.testimonial.role}</p>
            </div>
          </div>
        </section>
      ) : null}

      {/* 9. "Get a Similar Result" CTA pre-selecting client's industry on /contact */}
      <CtaBand
        eyebrow={`Built for ${client.industryLabel}`}
        headline={`Want a similar breakthrough for your ${client.industryLabel.toLowerCase()} brand?`}
        description="Start a brief with your industry pre-selected—we'll send tailored Reels hooks, campaign ideas, and timelines within 24 hours."
        primaryLabel="Get a Similar Result"
        primaryHref={`/contact?industry=${client.industry}&ref=${client.slug}`}
        secondaryLabel="Request Free Audit"
        secondaryHref="/audit"
        tone="accent"
      />

      {/* 10. Next Project Teaser Band */}
      {nextClient && nextClient.slug !== client.slug ? (
        <section className="border-t border-line bg-canvas py-14 md:py-20">
          <div className="container-editorial">
            <p className="type-eyebrow text-ink-secondary">Next Case Study</p>
            <Link
              href={`/work/${nextClient.slug}`}
              data-cursor="view"
              className="group mt-4 grid items-center gap-6 rounded-[1.75rem] border border-line bg-surface p-5 transition-all duration-300 hover:border-ink/40 hover:shadow-[0_24px_56px_-28px_rgba(14,14,17,0.2)] sm:p-7 lg:grid-cols-12"
            >
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-dark lg:col-span-5">
                <Image
                  src={nextClient.coverImage.src}
                  alt={nextClient.coverImage.alt}
                  width={nextClient.coverImage.width}
                  height={nextClient.coverImage.height}
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <Badge variant="outline">{nextClient.industryLabel}</Badge>
                  <h2 className="type-display-2 mt-3 text-ink transition-colors group-hover:text-accent-ink">
                    {nextClient.headlineResult}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {nextClient.brief}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-2.5 font-display text-sm font-bold text-ink group-hover:text-accent-ink">
                  <span>Explore {nextClient.name} Showcase</span>
                  <ElongatedArrow />
                </span>
              </div>
            </Link>
          </div>
        </section>
      ) : null}
    </GsapPageReveal>
  );
}

export default function ClientShowcasePage({ params }: ClientPageProps) {
  return (
    <Suspense fallback={<ClientShowcaseSkeleton />}>
      <ClientShowcaseContent params={params} />
    </Suspense>
  );
}
