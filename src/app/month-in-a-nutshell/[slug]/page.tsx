import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  getAllNutshellEditions,
  getNutshellEditionBySlug,
} from "@data/nutshell";
import { SITE_CONFIG } from "@data/site";
import { createPageMetadata } from "@/lib/seo/metadata";
import { getSiteUrl } from "@/lib/utils";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { ReadingProgressBar } from "@/components/journal/ReadingProgressBar";
import { ShareButtons } from "@/components/journal/ShareButtons";
import { NutshellEditionArtwork } from "@/components/monthly/NutshellEditionArtwork";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { VideoPlayer } from "@/components/shared/VideoPlayer";
import { CtaBand } from "@/components/shared/CtaBand";
import { InstagramLogoIcon } from "@/components/ui/SocialIcons";
import { JsonLd } from "@/components/shared/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";

interface NutshellEditionProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllNutshellEditions().map((edition) => ({ slug: edition.slug }));
}

export async function generateMetadata({
  params,
}: NutshellEditionProps): Promise<Metadata> {
  const { slug } = await params;
  const edition = getNutshellEditionBySlug(slug);
  if (!edition) {
    return createPageMetadata({
      title: "Edition Not Found",
      description: "Requested Month In A Nutshell edition could not be found.",
      path: `/month-in-a-nutshell/${slug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: edition.title,
    description: edition.excerpt,
    path: `/month-in-a-nutshell/${edition.slug}`,
  });
}

function EditionSkeleton() {
  return (
    <div className="bg-white px-[5%] py-16">
      <div className="mx-auto max-w-[80rem] space-y-6">
        <div className="h-14 max-w-3xl rounded bg-[#efefef]" />
        <div className="aspect-video w-full rounded-[20px] bg-[#efefef]" />
      </div>
    </div>
  );
}

async function NutshellEditionContent({ params }: NutshellEditionProps) {
  const { slug } = await params;
  const edition = getNutshellEditionBySlug(slug);

  if (!edition) {
    notFound();
  }

  const allEditions = getAllNutshellEditions();
  const moreEditions = allEditions
    .filter((item) => item.slug !== edition.slug)
    .slice(0, 3);
  const fullUrl = `${getSiteUrl()}/month-in-a-nutshell/${edition.slug}`;

  return (
    <GsapPageReveal className="bg-white text-black">
      <ReadingProgressBar />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Month In A Nutshell", path: "/month-in-a-nutshell" },
          { name: edition.title, path: `/month-in-a-nutshell/${edition.slug}` },
        ])}
      />

      <article className="relative z-[1] bg-white px-[5%] text-black">
        <div className="mx-auto max-w-[80rem] pt-10 pb-16 sm:pt-14 md:pb-24 lg:pt-20">
          {/* Clean back link */}
          <div className="mb-6">
            <Link
              href="/month-in-a-nutshell"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#555555] hover:text-black"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>All Month In A Nutshell Editions</span>
            </Link>
          </div>

          <h1 className="font-display text-[26px] font-bold leading-[1.2] text-black sm:text-[36px] md:text-[42px] lg:text-[48px]">
            {edition.title}
          </h1>

          {/* Publish Date + Share Bar */}
          <div className="mt-6 flex w-full flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between md:mt-8">
            <p className="text-sm leading-[1.5] text-[#444444]">
              <time dateTime={edition.publishedAt}>{edition.displayDate}</time>
            </p>
            <ShareButtons title={edition.title} url={fullUrl} />
          </div>

          {/* Rounded-20 Custom Monthly Edition Cover Poster */}
          <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-[20px] md:mt-10">
            <NutshellEditionArtwork
              theme={edition.theme}
              editionLabel={edition.editionLabel}
            />
          </div>

          {/* Clean Centered Editorial Highlights Column */}
          <div className="mt-10 sm:px-[10%] md:mt-14 lg:mt-16">
            <h2 className="font-display text-[22px] font-bold leading-[1.3] text-black sm:text-[28px]">
              {edition.introHeading}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#222222] sm:text-base">
              {edition.introBody}
            </p>

            <div className="mt-12 space-y-14">
              {edition.highlights.map((item) => (
                <section key={item.id} className="border-t border-black/10 pt-10">
                  <h3 className="font-display text-[20px] font-bold leading-[1.3] text-black sm:text-[26px]">
                    {item.heading}
                  </h3>

                  {item.metric ? (
                    <p className="mt-2 text-xs font-semibold text-accent-ink sm:text-sm">
                      {item.metric}
                    </p>
                  ) : null}

                  <p className="mt-4 text-[15px] leading-[1.7] text-[#222222] sm:text-base">
                    {item.body}
                  </p>

                  {/* Embedded Playable Stratwings Video */}
                  {item.video ? (
                    <div
                      className={
                        item.video.aspect === "9/16"
                          ? "mx-auto mt-8 w-full max-w-[340px]"
                          : "mx-auto mt-8 w-full max-w-[680px]"
                      }
                    >
                      <VideoPlayer
                        video={{
                          id: item.video.id,
                          title: item.video.title,
                          url: item.video.src,
                          provider: "mp4",
                          poster: {
                            src: item.video.poster,
                            alt: item.video.title,
                            width: item.video.aspect === "9/16" ? 720 : 1600,
                            height: item.video.aspect === "9/16" ? 1280 : 900,
                          },
                        }}
                        aspectRatio={item.video.aspect}
                        cleanPhoneFrame
                        showCaption={false}
                        className="rounded-[14px] border-0 bg-[#0E0E11]"
                      />
                    </div>
                  ) : null}

                  {/* Clean Edge-to-Edge Editorial Photo */}
                  {item.image ? (
                    <figure
                      className={
                        item.image.aspect === "3/2"
                          ? "relative mx-auto mt-8 aspect-[3/2] w-full max-w-[680px] overflow-hidden rounded-[14px] bg-[#efefef]"
                          : item.image.aspect === "4/3"
                            ? "relative mx-auto mt-8 aspect-[4/3] w-full max-w-[540px] overflow-hidden rounded-[14px] bg-[#efefef]"
                            : "relative mx-auto mt-8 aspect-video w-full max-w-[680px] overflow-hidden rounded-[14px] bg-[#efefef]"
                      }
                    >
                      <SkeletonImage
                        src={item.image.src}
                        alt={item.image.alt}
                        fill
                        loading="eager"
                        skeletonTone="light"
                        skeletonSize="md"
                        sizes="(min-width: 768px) 680px, 92vw"
                        className={
                          item.image.objectPosition === "top"
                            ? "object-cover object-top"
                            : "object-cover"
                        }
                      />
                    </figure>
                  ) : null}

                  {/* Direct Brand Case Study / Instagram Links */}
                  {item.caseStudyHref || item.instagramUrl ? (
                    <div className="mt-6 flex flex-wrap items-center gap-5 text-sm font-medium">
                      {item.caseStudyHref ? (
                        <Link
                          href={item.caseStudyHref}
                          className="inline-flex items-center gap-1.5 border-b border-black/50 pb-0.5 text-black hover:border-black"
                        >
                          <span>{item.caseStudyLabel ?? "Read Brand Case Study"}</span>
                          <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </Link>
                      ) : null}

                      {item.instagramUrl ? (
                        <a
                          href={item.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 border-b border-black/35 pb-0.5 text-[#333333] hover:border-black hover:text-black"
                        >
                          <InstagramLogoIcon className="h-4 w-4 shrink-0" />
                          <span>Watch on Instagram</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </section>
              ))}
            </div>
          </div>
        </div>
      </article>

      {/* More Editions Strip */}
      <section
        aria-label="More Month In A Nutshell editions"
        className="border-t border-black/10 bg-white px-[5%] py-16 md:py-20"
      >
        <div className="mx-auto max-w-[80rem]">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-display text-[24px] font-bold text-black sm:text-[32px]">
              More Editions
            </h2>
            <Link
              href="/month-in-a-nutshell"
              className="inline-flex shrink-0 items-center gap-1.5 border-b border-black/50 pb-0.5 font-display text-sm font-medium text-black hover:border-black"
            >
              <span>View All Editions</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <ul className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-3">
            {moreEditions.map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/month-in-a-nutshell/${other.slug}`}
                  data-cursor-text="Read Edition"
                  className="block w-full text-black"
                >
                  <div className="relative aspect-video w-full overflow-hidden rounded-[12px]">
                    <NutshellEditionArtwork
                      theme={other.theme}
                      editionLabel={other.editionLabel}
                    />
                  </div>
                  <h3 className="mt-3 font-display text-[15px] font-medium leading-[1.4] text-black">
                    {other.title}
                  </h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        headline="Want your brand featured in next month's Nutshell?"
        description="Book a strategy call with our Siliguri and Bangalore teams to plan your next campaign, 3D CGI drop, or Reels series."
        primaryLabel="Book a Call"
        primaryHref={SITE_CONFIG.bookingUrl}
        secondaryLabel="Read Our Blog"
        secondaryHref="/journal"
      />
    </GsapPageReveal>
  );
}

export default function NutshellEditionPage({ params }: NutshellEditionProps) {
  return (
    <Suspense fallback={<EditionSkeleton />}>
      <NutshellEditionContent params={params} />
    </Suspense>
  );
}

