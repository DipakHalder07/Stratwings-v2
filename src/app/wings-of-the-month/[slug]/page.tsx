import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  getAllNutshellEditions,
  getNutshellEditionBySlug,
} from "@data/nutshell";
import { createPageMetadata } from "@/lib/seo/metadata";
import { getSiteUrl } from "@/lib/utils";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { ReadingProgressBar } from "@/components/journal/ReadingProgressBar";
import { ShareButtons } from "@/components/journal/ShareButtons";
import { EditorialBanner } from "@/components/shared/EditorialBanner";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { VideoPlayer } from "@/components/shared/VideoPlayer";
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
      description: "Requested Wings of the Month edition could not be found.",
      path: `/wings-of-the-month/${slug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: edition.title,
    description: edition.excerpt,
    path: `/wings-of-the-month/${edition.slug}`,
  });
}

function EditionSkeleton() {
  return (
    <div className="container-editorial bg-white py-16">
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
  const fullUrl = `${getSiteUrl()}/wings-of-the-month/${edition.slug}`;

  return (
    <GsapPageReveal className="bg-white text-black">
      <ReadingProgressBar />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Wings of the Month", path: "/wings-of-the-month" },
          { name: edition.title, path: `/wings-of-the-month/${edition.slug}` },
        ])}
      />

      <article className="container-editorial relative z-[1] bg-white text-black">
        <div className="mx-auto max-w-[80rem] pt-10 pb-16 sm:pt-14 md:pb-24 lg:pt-20">
          {/* Clean back link */}
          <div className="mb-6">
            <Link
              href="/wings-of-the-month"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#555555] hover:text-black"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>All Wings of the Month Editions</span>
            </Link>
          </div>

          <h1 className="font-display text-[26px] font-bold leading-[1.2] text-black sm:text-[36px] md:text-[42px] lg:text-[48px]">
            {edition.title}
          </h1>

          {/* Publish Date + Share Bar */}
          <div data-gsap-hero-fade className="mt-6 flex w-full flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between md:mt-8">
            <p className="text-sm leading-[1.5] text-[#444444]">
              <time dateTime={edition.publishedAt}>{edition.displayDate}</time>
            </p>
            <ShareButtons title={edition.title} url={fullUrl} />
          </div>

          {/* Rounded-20 Custom Monthly Edition Cover Poster */}
          <EditorialBanner
            heading={edition.displayMonth.split(" ")[0]}
            label="Wings of the Month"
            accentHex={edition.banner.accentHex}
            photo={edition.banner.photo}
            priority
            className="mt-8 rounded-[20px] md:mt-10"
          />

          {/* Clean Centered Editorial Highlights Column */}
          <div className="mt-10 sm:px-[10%] md:mt-14 lg:mt-16">
            <h2 data-gsap-split className="font-display text-[22px] font-bold leading-[1.3] text-black sm:text-[28px]">
              {edition.introHeading}
            </h2>
            <p data-gsap-reveal className="mt-4 text-[15px] leading-[1.7] text-[#222222] sm:text-base">
              {edition.introBody}
            </p>

            <div className="mt-12 space-y-14">
              {edition.highlights.map((item) => {
                const isSpotlight =
                  item.heading.includes("STUDIO SPOTLIGHT") ||
                  item.caseStudyHref === "/culture";

                if (isSpotlight) {
                  return (
                    <section
                      key={item.id}
                      data-gsap-children
                      className="border-t border-black/10 pt-8"
                    >
                      <div className="flex flex-col gap-4 rounded-[14px] border border-black/10 bg-[#FAFAFA] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-4">
                        <div className="flex min-w-0 items-center gap-3.5">
                          {item.image ? (
                            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-[#efefef]">
                              <SkeletonImage
                                src={item.image.src}
                                alt={item.image.alt}
                                fill
                                loading="eager"
                                skeletonTone="light"
                                skeletonSize="sm"
                                sizes="56px"
                                className="object-cover object-top"
                              />
                            </div>
                          ) : null}
                          <div className="min-w-0">
                            <h3 className="truncate font-display text-[16px] font-bold leading-snug text-black sm:text-[17px]">
                              {item.heading.replace(/^\d+\.\s*STUDIO SPOTLIGHT:\s*/i, "")}
                            </h3>
                            <p className="mt-0.5 line-clamp-1 text-[13px] text-[#55555E]">
                              {item.body}
                            </p>
                          </div>
                        </div>

                        {item.caseStudyHref ? (
                          <Link
                            href={item.caseStudyHref}
                            className="inline-flex shrink-0 items-center gap-1 self-start border-b border-black/45 pb-0.5 text-[13px] font-medium text-black hover:border-black sm:self-center"
                          >
                            <span>{item.caseStudyLabel ?? "Explore Studio Culture"}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          </Link>
                        ) : null}
                      </div>
                    </section>
                  );
                }

                return (
                <section key={item.id} data-gsap-children className="border-t border-black/10 pt-10">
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
                );
              })}
            </div>
          </div>
        </div>
      </article>

      {/* More Editions Strip */}
      <section
        aria-label="More Wings of the Month editions"
        className="border-t border-black/10 bg-white py-16 md:py-20"
      >
        <div className="container-editorial">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 data-gsap-split className="font-display text-[24px] font-bold text-black sm:text-[32px]">
              More Editions
            </h2>
            <Link
              href="/wings-of-the-month"
              className="inline-flex shrink-0 items-center gap-1.5 border-b border-black/50 pb-0.5 font-display text-sm font-medium text-black hover:border-black"
            >
              <span>View All Editions</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <ul className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-3">
            {moreEditions.map((other) => (
              <li key={other.slug} data-gsap-stagger-item>
                <Link
                  href={`/wings-of-the-month/${other.slug}`}
                  data-cursor-text="Read Edition"
                  className="block w-full text-black"
                >
                  <EditorialBanner
                    heading={other.displayMonth.split(" ")[0]}
                    label="Wings of the Month"
                    accentHex={other.banner.accentHex}
                    photo={other.banner.photo}
                    className="rounded-[12px]"
                  />
                  <h3 className="mt-3 font-display text-[15px] font-medium leading-[1.4] text-black">
                    {other.title}
                  </h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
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

