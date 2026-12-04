import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { getAllServices, getServiceBySlug, getServiceSlugs } from "@/lib/cms/services";
import { getAllClients } from "@/lib/cms/clients";
import { createPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbJsonLd, buildFaqPageJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/shared/JsonLd";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { CtaBand } from "@/components/shared/CtaBand";
import { SectionHeading } from "@/components/shared/SectionHeading";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getServiceSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) {
    return createPageMetadata({
      title: "Service Not Found",
      description: "Requested Stratwings service could not be found.",
      path: `/services/${slug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: `${service.title} Agency in Siliguri & Bangalore`,
    description: service.shortSummary,
    path: `/services/${service.slug}`,
  });
}

function ServiceSkeleton() {
  return (
    <div className="bg-canvas py-16">
      <div className="container-editorial space-y-6">
        <div className="h-6 w-32 rounded-full bg-subtle" />
        <div className="h-24 max-w-3xl rounded-2xl bg-subtle" />
        <div className="h-64 rounded-3xl bg-subtle" />
      </div>
    </div>
  );
}

async function ServiceDetailContent({ params }: ServicePageProps) {
  const { slug } = await params;
  const [service, allClients, allServices] = await Promise.all([
    getServiceBySlug(slug),
    getAllClients(),
    getAllServices(),
  ]);

  if (!service) {
    notFound();
  }

  const relatedClients = allClients.filter(
    (c) =>
      service.relatedClientSlugs.includes(c.slug) || c.services.includes(service.slug)
  );
  const otherServices = allServices.filter((s) => s.slug !== service.slug).slice(0, 4);

  return (
    <GsapPageReveal className="bg-canvas">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />
      {service.faqs.length > 0 ? <JsonLd data={buildFaqPageJsonLd(service.faqs)} /> : null}
      {/* Service Hero */}
      <section className="border-b border-line pt-10 pb-14 md:pt-14 md:pb-18">
        <div className="container-editorial">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All Services</span>
          </Link>

          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="accentSoft">Service {service.index}</Badge>
                <Badge variant="outline">{service.title}</Badge>
              </div>
              <h1 className="type-hero mt-4 text-ink">
                <span className="block overflow-hidden pb-[0.06em]">
                  <span data-gsap-line className="block">
                    {service.heroHeadline}
                  </span>
                </span>
              </h1>
              <p data-gsap-hero-fade className="type-lead mt-4 max-w-2xl text-ink-secondary">
                {service.overview}
              </p>
            </div>

            <div data-gsap-hero-fade className="rounded-2xl border border-line bg-surface p-6 lg:col-span-4">
              <p className="type-eyebrow text-accent-ink">Indicative Starting Point</p>
              <p className="mt-2 font-display text-2xl font-bold text-ink">
                {service.startingPriceLabel}
              </p>
              <p className="mt-1.5 text-xs text-ink-secondary">
                Tailored to shoot cadence, markets, and ad volume.
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                <Button asChild variant="primary" size="md" className="w-full justify-between">
                  <Link href={`/contact?service=${service.slug}`}>
                    <span>Get a Custom Proposal</span>
                    <ElongatedArrow />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="md" className="w-full">
                  <Link href="/pricing#calculator">Estimate in Quote Calculator</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables & Process */}
      <section className="border-b border-line bg-surface py-16 md:py-22">
        <div className="container-editorial grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="What's Included"
              title="Concrete deliverables every sprint."
              description="Clear weekly outputs with direct team visibility."
            />
            <ul className="mt-6 space-y-3">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-line bg-canvas p-4 text-sm font-medium text-ink"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Our Process"
              title={`How we execute ${service.shortTitle}`}
            />
            <div className="mt-6 space-y-4">
              {service.processSteps.map((step) => (
                <div
                  key={step.step}
                  className="rounded-2xl border border-line bg-canvas p-6"
                >
                  <span className="font-display text-xs font-bold uppercase tracking-[0.14em] text-accent-ink">
                    Step {step.step}
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Case Studies */}
      {relatedClients.length > 0 ? (
        <section className="border-b border-line bg-canvas py-16 md:py-22">
          <div className="container-editorial">
            <SectionHeading
              eyebrow="Proof of Work"
              title={`Case studies featuring ${service.shortTitle}`}
              action={
                <Button asChild variant="outline" size="md">
                  <Link href={`/work?service=${service.slug}`}>View All Related Work</Link>
                </Button>
              }
              className="mb-10"
            />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedClients.slice(0, 3).map((client) => (
                <Link
                  key={client.slug}
                  href={`/work/${client.slug}`}
                  data-cursor="view"
                  className="group overflow-hidden rounded-2xl border border-line bg-surface transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-dark">
                    <Image
                      src={client.coverImage.src}
                      alt={client.coverImage.alt}
                      width={client.coverImage.width}
                      height={client.coverImage.height}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute right-3 bottom-3 rounded-full bg-accent px-3 py-1 font-display text-xs font-extrabold text-ink">
                      {client.keyStat.value}
                    </span>
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-semibold text-accent-ink">
                      {client.industryLabel}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-bold text-ink group-hover:text-accent-ink">
                      {client.headlineResult}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Service FAQs */}
      {service.faqs.length > 0 ? (
        <section className="border-b border-line bg-surface py-16 md:py-22">
          <div className="container-editorial grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="Common Questions"
                title={`${service.shortTitle} FAQs`}
                description="Straight answers before we hop on a discovery call."
              />
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={service.faqs} />
            </div>
          </div>
        </section>
      ) : null}

      {/* Other Services cross-links */}
      <section className="bg-canvas py-14">
        <div className="container-editorial">
          <p className="type-eyebrow mb-4 text-ink-secondary">Pairs Well With</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-line bg-surface px-5 py-4 transition-colors hover:border-ink"
              >
                <span className="font-display text-sm font-bold text-ink group-hover:text-accent-ink">
                  {other.shortTitle}
                </span>
                <ArrowUpRight className="h-4 w-4 text-ink-muted group-hover:text-accent-ink" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={`Scale ${service.shortTitle}`}
        headline={`Ready to turn ${service.title.toLowerCase()} into predictable pipeline?`}
        primaryLabel="Start a Project"
        primaryHref={`/contact?service=${service.slug}`}
        secondaryLabel="Get a Free Audit"
        secondaryHref="/audit"
      />
    </GsapPageReveal>
  );
}

export default function ServiceDetailPage({ params }: ServicePageProps) {
  return (
    <Suspense fallback={<ServiceSkeleton />}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}
