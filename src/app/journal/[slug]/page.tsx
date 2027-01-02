import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { getAllJournalPosts, getJournalPostBySlug } from "@/lib/cms/journal";
import { createPageMetadata } from "@/lib/seo/metadata";
import { getSiteUrl } from "@/lib/utils";
import { ShareButtons } from "@/components/journal/ShareButtons";
import { ReadingProgressBar } from "@/components/journal/ReadingProgressBar";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { EditorialBanner } from "@/components/shared/EditorialBanner";
import { JsonLd } from "@/components/shared/JsonLd";
import { BannerSkeleton, SkeletonBlock, SkeletonSurface, SkeletonText } from "@/components/shared/Skeleton";
import { buildArticleJsonLd, buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";

interface JournalArticleProps {
  params: Promise<{ slug: string }>;
}

const mdxComponents = {
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      {...props}
      className="mt-10 mb-4 scroll-mt-24 text-[22px] font-bold leading-[1.3] text-black sm:text-[27.2px]"
    />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      {...props}
      className="mt-10 mb-5 scroll-mt-24 text-[21px] font-bold leading-[1.3] text-black sm:text-[27.2px]"
    />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p {...props} className="mt-5 text-[15px] leading-[1.6] text-black" />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul
      {...props}
      className="mt-4 mb-2.5 list-disc space-y-2 pl-10 text-[15px] leading-[1.6] text-ink-secondary sm:text-[16px]"
    />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol
      {...props}
      className="mt-4 mb-2.5 list-decimal space-y-2 pl-10 text-[15px] leading-[1.6] text-ink-secondary sm:text-[16px]"
    />
  ),
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong {...props} className="font-semibold text-black" />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
    const href = props.href ?? "#";
    if (href.startsWith("/")) {
      return (
        <Link href={href} className="font-medium text-black underline underline-offset-4">
          {props.children}
        </Link>
      );
    }
    return (
      <a
        {...props}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-black underline underline-offset-4"
      />
    );
  },
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      {...props}
      className="my-6 border-l-2 border-ink pl-5 text-[16px] italic leading-[1.6] text-ink-secondary"
    />
  ),
};

export async function generateStaticParams() {
  const posts = await getAllJournalPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: JournalArticleProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getJournalPostBySlug(slug);
  if (!post) {
    return createPageMetadata({
      title: "Article Not Found",
      description: "Requested Stratwings Blog article could not be found.",
      path: `/journal/${slug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: post.seoTitle,
    description: post.excerpt,
    path: `/journal/${post.slug}`,
    ogImagePath: `/journal/${post.slug}/opengraph-image`,
  });
}

function ArticleSkeleton() {
  return (
    <SkeletonSurface className="bg-white">
      <div className="container-editorial">
        <div className="mx-auto max-w-[80rem] pb-16 pt-16 md:pb-24 md:pt-24 lg:pt-28">
          <SkeletonText chars={54} className="type-display-1 sm:pb-5" />
          <div className="mt-8 flex w-full flex-col items-start sm:flex-row sm:items-end sm:justify-between md:mt-10 lg:mt-8">
            <SkeletonText chars={12} className="text-sm leading-[1.5] max-[479px]:mb-4" />
            <SkeletonBlock className="h-8 w-40 rounded-[20px]" />
          </div>
          <BannerSkeleton className="mt-12 rounded-[20px] md:mt-[4.5rem] lg:mt-8" />
          <div className="mt-10 space-y-6 text-base leading-[1.7] sm:px-[10%] md:mt-14 lg:mt-16">
            <SkeletonText chars={260} />
            <SkeletonText chars={320} />
            <SkeletonText chars={30} className="type-display-2" />
            <SkeletonText chars={280} />
            <SkeletonText chars={300} />
          </div>
        </div>
      </div>
    </SkeletonSurface>
  );
}

async function JournalArticleContent({ params }: JournalArticleProps) {
  const { slug } = await params;
  if (slug.includes("month-in-a-nutshell")) {
    redirect("/wings-of-the-month");
  }
  const post = await getJournalPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const fullUrl = `${getSiteUrl()}/journal/${post.slug}`;

  return (
    <GsapPageReveal className="bg-white text-black">
      <ReadingProgressBar />
      <JsonLd data={buildArticleJsonLd(post)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/journal" },
          { name: post.title, path: `/journal/${post.slug}` },
        ])}
      />

      <article className="container-editorial relative z-[1] bg-white text-black">
        <div className="mx-auto max-w-[80rem] pb-16 pt-16 md:pb-24 md:pt-24 lg:pt-28">
          <h1 className="type-display-1 text-ink sm:pb-5">
            {post.title}
          </h1>

          {/* Publish Date + Share Bar */}
          <div data-gsap-hero-fade className="mt-8 flex w-full flex-col items-start sm:flex-row sm:items-end sm:justify-between md:mt-10 lg:mt-8">
            <p className="flex text-sm leading-[1.5] text-black max-[479px]:mb-4">
              <time dateTime={post.publishedAt}>{post.displayDate}</time>
            </p>
            <ShareButtons title={post.title} url={fullUrl} />
          </div>

          {/* Rounded-20 Cover Visual */}
          <EditorialBanner
            heading={post.banner.heading}
            label={post.category}
            accentHex={post.banner.accentHex}
            photo={{ ...post.coverImage, position: post.banner.position }}
            priority
            className="mt-12 rounded-[20px] md:mt-[4.5rem] lg:mt-8"
          />

          {/* Clean Centered Prose Column */}
          <div data-gsap-children className="mt-10 sm:mb-8 sm:px-[10%] md:mb-12 md:mt-14 lg:mb-0 lg:mt-16">
            <MDXRemote
              source={post.content}
              components={mdxComponents}
              options={{
                mdxOptions: {
                  remarkPlugins: [remarkGfm],
                  rehypePlugins: [rehypeSlug],
                },
              }}
            />
          </div>
        </div>
      </article>
    </GsapPageReveal>
  );
}

export default function JournalArticlePage({ params }: JournalArticleProps) {
  return (
    <Suspense fallback={<ArticleSkeleton />}>
      <JournalArticleContent params={params} />
    </Suspense>
  );
}
