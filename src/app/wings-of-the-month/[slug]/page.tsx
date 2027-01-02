import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  getAllNutshellEditions,
  getNutshellEditionBySlug,
  type NutshellHighlightItem,
} from "@data/nutshell";
import { createPageMetadata } from "@/lib/seo/metadata";
import { cn, getSiteUrl } from "@/lib/utils";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { ReadingProgressBar } from "@/components/journal/ReadingProgressBar";
import { ShareButtons } from "@/components/journal/ShareButtons";
import { EditorialBanner } from "@/components/shared/EditorialBanner";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { VideoPlayer } from "@/components/shared/VideoPlayer";
import { InstagramLogoIcon } from "@/components/ui/SocialIcons";
import { JsonLd } from "@/components/shared/JsonLd";
import { LogoSkeleton } from "@/components/shared/LogoSkeleton";
import { BannerSkeleton, SkeletonBlock, SkeletonSurface, SkeletonText } from "@/components/shared/Skeleton";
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
    <SkeletonSurface className="bg-white">
      <div className="container-editorial pt-8 pb-16 sm:pt-12 md:pb-24">
        <SkeletonText chars={12} className="text-sm" />
        <div className="mt-6 grid items-center gap-8 lg:mt-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SkeletonText chars={33} className="type-display-2" />
            <SkeletonText chars={34} className="type-display-3 mt-4" />
            <SkeletonText chars={112} className="mt-4 text-base leading-[1.6] sm:text-lg" />
            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <SkeletonText chars={12} className="text-sm" />
              <SkeletonBlock className="h-8 w-40 rounded-[20px]" />
            </div>
          </div>
          <BannerSkeleton className="rounded-[16px] lg:col-span-7 lg:rounded-[20px]" />
        </div>

        <div className="mt-14 space-y-14 md:mt-20 md:space-y-20 lg:space-y-24">
          {[0, 1, 2].map((row) => (
            <div key={row} className="grid items-center gap-6 md:grid-cols-12 md:gap-10 lg:gap-16">
              <div className={cn("md:col-span-7", row % 2 === 1 && "md:order-last")}>
                <div className={cn(MEDIA_FRAME, "aspect-[4/3]")}>
                  <LogoSkeleton tone="light" size="lg" />
                </div>
              </div>
              <div className="md:col-span-5">
                <SkeletonText
                  chars={14}
                  className="font-display text-[26px] leading-[1.12] tracking-[-0.03em] sm:text-[32px] lg:text-[38px]"
                />
                <SkeletonText chars={36} className="mt-3 text-lg leading-[1.4]" />
                <SkeletonText chars={150} className="mt-3 text-[15px] leading-[1.7] sm:text-base" />
                <SkeletonText chars={20} className="mt-6 text-sm" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </SkeletonSurface>
  );
}

const MEDIA_FRAME = "relative w-full overflow-hidden rounded-[16px] lg:rounded-[20px]";

/** One wide frame per story: photo, film, vertical Reel on a tint, or the brand's logo and top number. */
function HighlightMedia({ item, accentHex }: { item: NutshellHighlightItem; accentHex: string }) {
  const tint = { backgroundColor: `color-mix(in srgb, ${accentHex} 12%, #FFFFFF)` };

  if (item.video) {
    const isVertical = item.video.aspect === "9/16";
    const player = (
      <VideoPlayer
        video={{
          id: item.video.id,
          title: item.video.title,
          url: item.video.src,
          provider: "mp4",
          poster: {
            src: item.video.poster,
            alt: item.video.title,
            width: isVertical ? 720 : 1600,
            height: isVertical ? 1280 : 900,
          },
        }}
        aspectRatio={item.video.aspect}
        cleanPhoneFrame
        showCaption={false}
        className="rounded-[14px] border-0 bg-[#0E0E11]"
      />
    );
    if (!isVertical) return player;
    return (
      <div data-theme-fixed className={cn(MEDIA_FRAME, "px-6 py-8 sm:py-10")} style={tint}>
        <div className="mx-auto w-full max-w-[250px] lg:max-w-[270px]">{player}</div>
      </div>
    );
  }

  if (item.image) {
    return (
      <div className={cn(MEDIA_FRAME, "aspect-[4/3] bg-[#efefef]")}>
        <SkeletonImage
          src={item.image.src}
          alt={item.image.alt}
          fill
          loading="eager"
          skeletonTone="light"
          skeletonSize="md"
          sizes="(min-width: 768px) 56vw, 92vw"
          className={cn("object-cover", item.image.objectPosition === "top" && "object-top")}
        />
      </div>
    );
  }

  const [figure, ...figureLabel] = item.metric?.split(" · ")[0]?.split(" ") ?? [];

  return (
    <div
      data-theme-fixed
      className={cn(
        MEDIA_FRAME,
        "flex aspect-[4/3] flex-col items-center justify-center gap-8 p-6 text-center text-[#0E0E11] sm:gap-10"
      )}
      style={tint}
    >
      {item.logoSrc ? (
        <div className="relative h-16 w-44 sm:h-24 sm:w-64">
          <Image
            src={item.logoSrc}
            alt={`${item.brand} logo`}
            fill
            sizes="256px"
            className="object-contain brightness-0"
          />
        </div>
      ) : null}
      {figure ? (
        <p className="font-display">
          <span className="block text-[56px] leading-none font-medium tracking-[-0.045em] sm:text-[80px] lg:text-[104px]">
            {figure}
          </span>
          <span className="mt-3 block text-base text-[#3F3F46] sm:text-lg">{figureLabel.join(" ")}</span>
        </p>
      ) : null}
    </div>
  );
}

async function NutshellEditionContent({ params }: NutshellEditionProps) {
  const { slug } = await params;
  const edition = getNutshellEditionBySlug(slug);

  if (!edition) {
    notFound();
  }

  const stories = edition.highlights.filter((item) => !item.isTeam);
  const teamNotes = edition.highlights.filter((item) => item.isTeam);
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
          { name: "Work", path: "/work" },
          { name: "Wings of the Month", path: "/wings-of-the-month" },
          { name: edition.title, path: `/wings-of-the-month/${edition.slug}` },
        ])}
      />

      <article className="container-editorial relative z-[1] bg-white pt-8 pb-16 text-black sm:pt-12 md:pb-24">
        <Link
          href="/wings-of-the-month"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#555555] hover:text-black"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>All editions</span>
        </Link>

        {/* Split hero: title and intro beside the cover */}
        <header className="mt-6 grid items-center gap-8 lg:mt-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h1 className="type-display-2 text-balance text-ink">{edition.title}</h1>
            <h2 className="type-display-3 mt-4 text-balance text-ink">{edition.introHeading}</h2>
            <p data-gsap-hero-fade className="mt-4 text-base leading-[1.6] text-ink-secondary sm:text-lg">
              {edition.introBody}
            </p>
            <div data-gsap-hero-fade className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <time dateTime={edition.publishedAt} className="text-sm text-[#555555]">
                {edition.displayDate}
              </time>
              <ShareButtons title={edition.title} url={fullUrl} />
            </div>
          </div>
          <div className="lg:col-span-7">
            <EditorialBanner
              heading={edition.displayMonth.split(" ")[0]}
              label="Wings of the Month"
              accentHex={edition.banner.accentHex}
              photo={edition.banner.photo}
              priority
              className="rounded-[16px] lg:rounded-[20px]"
            />
          </div>
        </header>

        

        {/* Stories: media and text swap sides on every row */}
        <div className="mt-14 space-y-14 md:mt-20 md:space-y-20 lg:space-y-24">
          {stories.map((item, idx) => (
            <section
              key={item.id}
              data-gsap-children
              className="grid items-center gap-6 md:grid-cols-12 md:gap-10 lg:gap-16"
            >
              <div className={cn("md:col-span-7", idx % 2 === 1 && "md:order-last")}>
                <HighlightMedia item={item} accentHex={edition.banner.accentHex} />
              </div>

              <div className="md:col-span-5">
                <h3 className="font-display text-[26px] font-medium leading-[1.12] tracking-[-0.03em] text-balance text-ink sm:text-[32px] lg:text-[38px]">
                  {item.brand}
                </h3>
                <p className="mt-3 text-lg font-medium leading-[1.4] text-ink">{item.heading}</p>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#444444] sm:text-base">{item.body}</p>
                {item.metric ? (
                  <p className="mt-4 text-sm font-semibold text-accent-ink">{item.metric}</p>
                ) : null}

                {item.caseStudyHref || item.instagramUrl ? (
                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium">
                    {item.caseStudyHref ? (
                      <Link
                        href={item.caseStudyHref}
                        className="inline-flex items-center gap-1.5 border-b border-black/50 pb-0.5 text-black hover:border-black"
                      >
                        <span>{item.caseStudyLabel ?? "Read the case study"}</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </Link>
                    ) : null}
                    {item.instagramUrl ? (
                      <a
                        href={item.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border-b border-black/50 pb-0.5 text-black hover:border-black"
                      >
                        <InstagramLogoIcon className="h-4 w-4 shrink-0" />
                        <span>Watch on Instagram</span>
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </section>
          ))}
        </div>

        {teamNotes.map((note) => (
          <aside
            key={note.id}
            data-gsap-reveal
            className="mt-14 flex items-center gap-4 border-t border-black/10 pt-6 md:mt-20"
          >
            {note.image ? (
              <div className="relative size-14 shrink-0 overflow-hidden rounded-full bg-[#efefef]">
                <SkeletonImage
                  src={note.image.src}
                  alt={note.image.alt}
                  fill
                  skeletonTone="light"
                  skeletonSize="sm"
                  sizes="56px"
                  className="object-cover object-top"
                />
              </div>
            ) : null}
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-base font-medium leading-snug text-ink">{note.brand}</h3>
              <p className="text-sm text-ink-muted">{note.heading}</p>
            </div>
            {note.caseStudyHref ? (
              <Link
                href={note.caseStudyHref}
                className="shrink-0 border-b border-black/50 pb-0.5 text-sm font-medium text-black hover:border-black"
              >
                {note.caseStudyLabel ?? "Meet the team"}
              </Link>
            ) : null}
          </aside>
        ))}
      </article>

      {/* More Editions Strip */}
      <section
        aria-label="More Wings of the Month editions"
        className="border-t border-black/10 bg-white py-16 md:py-20"
      >
        <div className="container-editorial">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 data-gsap-split className="type-display-2 text-ink">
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
                    {other.introHeading}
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

