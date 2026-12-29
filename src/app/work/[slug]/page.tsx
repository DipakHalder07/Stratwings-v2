import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllClients, getClientAllVideos, getClientBySlug } from "@/lib/cms/clients";
import { getAllServices } from "@/lib/cms/services";
import { createPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbJsonLd, buildVideoObjectJsonLd } from "@/lib/seo/jsonld";
import { formatHeadline } from "@/lib/utils";
import { JsonLd } from "@/components/shared/JsonLd";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { getClientLogo } from "@/components/work/CaseStudyBanner";
import { CaseStudyHeroVideo } from "@/components/work/CaseStudyHeroVideo";
import { CaseStudyAllVideosSection } from "@/components/work/CaseStudyAllVideosSection";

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

  const services = await getAllServices();
  const workDone = services
    .filter((service) => client.services.includes(service.slug))
    .slice(0, 3)
    .map((service) => service.shortTitle);
  const title =
    [
      `${client.name} Case Study | ${client.industryLabel}`,
      `${client.name} Digital Marketing Case Study`,
    ].find((option) => option.length <= MAX_TITLE_LENGTH) ?? `${client.name} Case Study`;

  return createPageMetadata({
    title,
    description: `How Stratwings worked with ${client.name} (${client.industryLabel}) on ${new Intl.ListFormat("en").format(workDone)}. See the work.`,
    path: `/work/${client.slug}`,
    ogImagePath: `/work/${client.slug}/opengraph-image`,
  });
}

/** Leaves room for the " | Stratwings" suffix within Google's ~60 character limit. */
const MAX_TITLE_LENGTH = 48;

function ClientShowcaseSkeleton() {
  return (
    <div className="container-editorial grid gap-8 bg-white pt-8 pb-12 sm:pt-10 lg:grid-cols-12 lg:items-center lg:gap-12">
      <div className="h-40 rounded bg-subtle lg:col-span-4" />
      <div className="aspect-video w-full rounded-[20px] bg-subtle lg:col-span-8" />
    </div>
  );
}

async function ClientShowcaseContent({ params }: ClientPageProps) {
  const { slug } = await params;
  const [client, services] = await Promise.all([
    getClientBySlug(slug),
    getAllServices(),
  ]);

  if (!client) {
    notFound();
  }

  const serviceMap = new Map(services.map((s) => [s.slug, s]));
  const extraGallery = client.photoshootGallery.filter(
    (img) => img.src !== client.coverImage.src
  );
  // Ensure video poster is full-bleed and distinct from the hero cover image
  const needsPosterSwap =
    Boolean(client.documentaryVideo) &&
    client.documentaryVideo!.poster.src === client.coverImage.src;

  const landscapeExtra =
    extraGallery.find((img) => img.width >= img.height) ?? extraGallery[0] ?? null;

  const videoPosterOverride = needsPosterSwap ? landscapeExtra : null;

  const { films, reels, allVideos } = getClientAllVideos(
    client,
    videoPosterOverride
  );
  const showcaseVideo = films[0] ?? null;

  return (
    <GsapPageReveal className="bg-white text-black">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: client.name, path: `/work/${client.slug}` },
        ])}
      />
      {allVideos.map((video) => (
        <JsonLd
          key={video.id}
          data={buildVideoObjectJsonLd({
            video,
            description: `${client.name} — ${video.title}. ${client.headlineResult}.`,
            pagePath: `/work/${client.slug}`,
          })}
        />
      ))}

      <article className="bg-white text-black">
        {/* 1. Brand, summary and project facts beside the film */}
        <CaseStudyHeroVideo
          clientName={client.name}
          headline={formatHeadline(client.headlineResult, client.name)}
          industry={client.industryLabel}
          services={client.services.map((serviceSlug) => ({
            title: serviceMap.get(serviceSlug)?.shortTitle ?? serviceSlug,
            href: `/services/${serviceSlug}`,
          }))}
          coverImage={client.coverImage}
          showcaseVideo={showcaseVideo}
          reels={reels}
          logo={getClientLogo(client.slug)}
          accentHex={client.accentHex}
        />

        {/* 2. Short brief and key numbers. Challenge and approach stay in the data for llms.txt */}
        <section className="relative z-[1] bg-subtle py-12 md:py-14">
          <div data-gsap-children className="container-editorial grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <p className="text-lg leading-[1.55] text-ink sm:text-xl lg:col-span-7">{client.brief}</p>
            <dl className="grid grid-cols-2 gap-6 lg:col-span-5">
              {client.results.counters.slice(0, 2).map((counter) => (
                <div key={counter.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1.5 text-sm leading-snug text-ink-secondary">{counter.label}</dt>
                  <dd className="font-display text-[32px] font-bold leading-none tracking-[-0.03em] text-ink sm:text-[40px]">
                    {counter.prefix ?? ""}
                    {counter.value}
                    {counter.suffix}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 3. Unified Brand Films, Reels & Carousels Showcase */}
        {allVideos.length > 0 || client.campaignCarousel || (client.campaignCarousels && client.campaignCarousels.length > 0) ? (
          <CaseStudyAllVideosSection
            clientName={client.name}
            films={films}
            reels={reels}
            carousels={[
              ...(client.campaignCarousel ? [client.campaignCarousel] : []),
              ...(client.campaignCarousels ?? []),
            ]}
          />
        ) : null}
      </article>
    </GsapPageReveal>
  );
}

export default function ClientCaseStudyPage(props: ClientPageProps) {
  return (
    <Suspense fallback={<ClientShowcaseSkeleton />}>
      <ClientShowcaseContent {...props} />
    </Suspense>
  );
}
