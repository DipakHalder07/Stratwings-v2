import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllClients, getClientAllVideos, getClientBySlug } from "@/lib/cms/clients";
import { getAllServices } from "@/lib/cms/services";
import { createPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbJsonLd, buildVideoObjectJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/shared/JsonLd";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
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
    <div className="bg-white px-[5%] pt-4 pb-12 sm:pt-6">
      <div className="aspect-video w-full rounded-[20px] bg-[#f4f4f6] sm:aspect-[20/9]" />
      <div className="mt-5 h-12 max-w-3xl rounded bg-[#f4f4f6]" />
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
    (client.documentaryVideo!.poster.src.includes("chalsa-showreel-poster") ||
      client.documentaryVideo!.poster.src === client.coverImage.src);

  const landscapeExtra =
    extraGallery.find((img) => img.width >= img.height) ?? extraGallery[0] ?? null;

  const videoPosterOverride = needsPosterSwap ? landscapeExtra : null;

  const { films, reels, allVideos } = getClientAllVideos(
    client,
    videoPosterOverride
  );
  const showcaseVideo = films[0] ?? null;

  const closingPlate =
    extraGallery.find((img) => img.src !== showcaseVideo?.poster.src) ??
    client.bestPosts.find(
      (p) =>
        p.image.src !== client.coverImage.src &&
        p.image.src !== showcaseVideo?.poster.src
    )?.image ??
    extraGallery[0] ??
    null;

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
        {/* 1 & 2. Cuetone-Style Rounded Hero Film/Visual Stage + Display Headline */}
        <CaseStudyHeroVideo
          clientName={client.name}
          headline={client.headlineResult}
          coverImage={client.coverImage}
          showcaseVideo={showcaseVideo}
          reels={reels}
          logo={getClientLogo(client.slug)}
          accentHex={client.accentHex}
        />

        {/* 3. Two-Column Services/Brief + Cuetone 3-Column Challenge / Solution / Results */}
        <section className="relative z-[1] bg-white px-[5%] pt-6 pb-8">
          <div className="flex flex-col gap-8 sm:flex-row">
            {/* Left Metadata Column (Services & Industry) */}
            <div data-gsap-children className="flex w-full flex-col items-start gap-6 sm:w-[30%]">
              <div>
                <h2 className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#66666E]">
                  Services
                </h2>
                <ul className="mt-2 space-y-1">
                  {client.services.map((svcSlug) => {
                    const svc = serviceMap.get(svcSlug);
                    return (
                      <li
                        key={svcSlug}
                        className="text-[15px] leading-[1.6] text-black"
                      >
                        <Link
                          href={`/services/${svcSlug}`}
                          className="text-black hover:underline underline-offset-4"
                        >
                          {svc?.title ?? svcSlug}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div>
                <h2 className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#66666E]">
                  Industry
                </h2>
                <p className="mt-2 text-[15px] leading-[1.6] text-black">
                  {client.industryLabel}
                </p>
              </div>
            </div>

            {/* Right Project Brief */}
            <div data-gsap-children className="w-full sm:w-[70%]">
              <h2 className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#66666E]">
                Project brief
              </h2>
              <p className="mt-2 max-w-3xl text-lg leading-[1.55] text-black sm:text-[22px]">
                {client.brief}
              </p>

              {client.testimonial ? (
                <p className="mt-6 text-[15px] italic leading-[1.6] text-[#444444]">
                  &ldquo;{client.testimonial.quote}&rdquo; — {client.testimonial.author},{" "}
                  {client.testimonial.role}
                </p>
              ) : null}
            </div>
          </div>

          {/* Cuetone 3-Column Editorial Breakdown: Challenge · Solution · Results */}
          <div data-gsap-children className="mt-12 grid grid-cols-1 gap-8 border-t border-black/10 pt-10 md:grid-cols-3 md:gap-10">
            <div>
              <h2 className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#66666E]">
                Challenge
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-black">
                {client.challenge}
              </p>
            </div>

            <div>
              <h2 className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#66666E]">
                Solution
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-black">
                {client.approach}
              </p>
            </div>

            <div>
              <h2 className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#66666E]">
                Results
              </h2>
              <ul className="mt-3 space-y-2 text-[15px] leading-[1.6] text-black">
                {client.results.counters.map((counter) => (
                  <li key={counter.label}>
                    <strong className="font-semibold">
                      {counter.prefix ?? ""}
                      {counter.value}
                      {counter.suffix}
                    </strong>{" "}
                    {counter.label.toLowerCase()}
                  </li>
                ))}
                {client.campaigns.map((campaign) => (
                  <li key={campaign.title} className="text-[#444444]">
                    {campaign.outcome}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 4b. Unified Brand Films, Reels & Carousels Showcase */}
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

        {/* 5. Closing Full-Width Showcase Plate Flowing Into Curved Footer */}
        {closingPlate ? (
          <div className="relative z-[1] bg-white px-[5%]">
            <span data-gsap-clip className="relative mt-[5%] block overflow-hidden rounded-[20px] bg-[#e6e5e5] min-[1440px]:rounded-t-none">
              <SkeletonImage
                src={closingPlate.src}
                alt={closingPlate.alt}
                width={closingPlate.width}
                height={closingPlate.height}
                loading="lazy"
                skeletonTone="light"
                skeletonSize="md"
                sizes="90vw"
                className="aspect-video h-auto w-full rounded-[20px] object-cover min-[1440px]:rounded-t-none"
              />
            </span>
          </div>
        ) : (
          <div className="h-8 bg-white" aria-hidden="true" />
        )}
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
