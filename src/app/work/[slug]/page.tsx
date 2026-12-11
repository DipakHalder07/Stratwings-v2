import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllClients, getClientBySlug } from "@/lib/cms/clients";
import { getAllServices } from "@/lib/cms/services";
import { createPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbJsonLd, buildVideoObjectJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/shared/JsonLd";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { VideoPlayer } from "@/components/shared/VideoPlayer";
import { PhoneMockup } from "@/components/shared/PhoneMockup";
import { CosmicBlueBackdrop } from "@/components/shared/CosmicBlueBackdrop";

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
    title: `${client.name} Case Study | ${client.industryLabel}`,
    description: `${client.headlineResult}. ${client.brief}`,
    path: `/work/${client.slug}`,
    ogImagePath: `/work/${client.slug}/opengraph-image`,
  });
}

function ClientShowcaseSkeleton() {
  return (
    <div className="bg-white p-[5%]">
      <div className="space-y-8">
        <div className="h-14 max-w-3xl rounded bg-[#e6e5e5]" />
        <div className="aspect-video w-full rounded-[20px] bg-[#e6e5e5]" />
      </div>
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

  const showcaseVideo = client.documentaryVideo
    ? {
        ...client.documentaryVideo,
        poster: videoPosterOverride ?? client.documentaryVideo.poster,
      }
    : null;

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
      {[
        ...(showcaseVideo ? [showcaseVideo] : []),
        ...client.reels,
      ].map((video) => (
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
        {/* 1. Editorial Hero Headline Matching Live Reference */}
        <section className="relative z-[1] flex flex-col items-start bg-white p-[5%]">
          <h1 className="text-[24px] font-bold capitalize leading-[1.2] text-black sm:text-[37px] sm:leading-[1.4] md:text-[36px] lg:text-[48px] xl:leading-[1.3]">
            {client.headlineResult}
          </h1>
        </section>

        {/* 2. Full-Width Rounded Cover Visual */}
        <div className="relative z-[1] bg-white px-[5%]">
          <span className="relative block overflow-hidden rounded-[20px] bg-[#e6e5e5]">
            <SkeletonImage
              src={client.coverImage.src}
              alt={client.coverImage.alt}
              width={client.coverImage.width}
              height={client.coverImage.height}
              priority
              loading="eager"
              skeletonTone="light"
              skeletonSize="lg"
              sizes="90vw"
              className="aspect-video h-auto w-full rounded-[20px] object-cover"
            />
          </span>
        </div>

        {/* 3. Two-Column 30% Metadata Sidebar + 70% Editorial Story Split */}
        <section className="relative z-[1] flex flex-col bg-white px-[5%] pt-[5%] max-[479px]:mb-[5%] sm:flex-row">
          {/* Left Metadata Column (Services & Industry) */}
          <div className="flex w-full flex-col items-start gap-5 max-[479px]:mb-5 sm:w-[30%] sm:gap-[30px]">
            <div>
              <h2 className="pb-[5px] text-[32px] font-bold leading-[36px] text-black xl:pb-0 xl:text-[24px] xl:leading-[1.4]">
                Services
              </h2>
              <ul className="space-y-1">
                {client.services.map((svcSlug) => {
                  const svc = serviceMap.get(svcSlug);
                  return (
                    <li
                      key={svcSlug}
                      className="min-h-10 pt-[5px] text-[15px] leading-[1.6] text-black"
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
              <h2 className="pb-[5px] text-[32px] font-bold leading-[36px] text-black xl:pb-0 xl:text-[24px] xl:leading-[1.4]">
                Industry
              </h2>
              <ul>
                <li className="min-h-10 pt-[5px] text-[15px] leading-[1.6] text-black">
                  {client.industryLabel}
                </li>
              </ul>
            </div>
          </div>

          {/* Right Editorial Rich-Text Narrative Matching Live Reference */}
          <div className="w-full text-[15px] leading-[1.5] text-black max-[639px]:mt-2.5 max-[639px]:border-t max-[639px]:border-[#bfbfbf] max-[639px]:py-[5%] sm:w-[70%]">
            <p>{client.brief}</p>
            <p>{client.challenge}</p>
            <p>{client.approach}</p>

            {client.campaigns.length > 0 ? (
              <>
                <p>Our execution included:</p>
                <ul className="mb-2.5 list-disc pl-10 text-[15px] leading-[1.5] text-[#333333] sm:text-[18px]">
                  {client.campaigns.map((campaign) => (
                    <li key={campaign.title}>
                      {campaign.title}: {campaign.objective} ({campaign.outcome})
                    </li>
                  ))}
                </ul>
              </>
            ) : null}

            <p className="mt-5">The campaign didn&apos;t just perform. It converted:</p>
            <ul className="mb-2.5 list-disc pl-10 text-[15px] leading-[1.5] text-[#333333] sm:text-[18px]">
              {client.results.counters.map((counter) => (
                <li key={counter.label}>
                  {counter.prefix ?? ""}
                  {counter.value}
                  {counter.suffix} {counter.label.toLowerCase()}
                </li>
              ))}
              {client.results.beforeAfter.map((metric) => (
                <li key={metric.label}>
                  {metric.label}: {metric.beforeDisplay} to {metric.afterDisplay}
                </li>
              ))}
            </ul>

            {client.testimonial ? (
              <p className="mt-5">
                &ldquo;{client.testimonial.quote}&rdquo; ({client.testimonial.author},{" "}
                {client.testimonial.role}
              </p>
            ) : null}

            <p className="mt-5">The Key Takeaway</p>
            <p>
              If you want your {client.industryLabel.toLowerCase()} brand to lead conversations
              and drive measurable demand like {client.name},{" "}
              <Link
                href={`/contact?industry=${client.industry}&ref=${client.slug}`}
                className="text-black underline underline-offset-4"
              >
                reach out to StratWings
              </Link>
              .
            </p>
          </div>
        </section>

        {/* 4. Full-Width Campaign Film (when available) */}
        {showcaseVideo ? (
          <div className="relative z-[1] mt-10 bg-white px-[5%]">
            <div className="relative aspect-video w-full overflow-hidden rounded-[20px] bg-black">
              <VideoPlayer
                video={showcaseVideo}
                aspectRatio="16/9"
                cleanPhoneFrame
                showCaption={false}
              />
            </div>
          </div>
        ) : null}

        {/* 4b. Vertical Reels Showcase inside Clean Titanium iPhones */}
        {client.reels.length > 0 ? (
          <section
            aria-label={`${client.name} vertical reels`}
            className="relative z-[1] mt-12 overflow-hidden bg-[#070B1E] px-[5%] py-14 text-white sm:py-16 md:mt-14 md:py-20"
          >
            <CosmicBlueBackdrop />
            <div className="relative z-10 mx-auto max-w-6xl">
              <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-10">
                {client.reels.slice(0, 3).map((reel) => (
                  <div key={reel.id} className="w-[248px] shrink-0 sm:w-[268px]">
                    <PhoneMockup video={reel} />
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {/* 5. Closing Full-Width Showcase Plate Flowing Into Curved Footer */}
        {closingPlate ? (
          <div className="relative z-[1] bg-white px-[5%]">
            <span className="relative mt-[5%] block overflow-hidden rounded-[20px] bg-[#e6e5e5] min-[1440px]:rounded-t-none">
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
