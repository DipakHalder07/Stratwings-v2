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
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { VideoPlayer } from "@/components/shared/VideoPlayer";
import { JsonLd } from "@/components/shared/JsonLd";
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
      className="mt-4 mb-2.5 list-disc space-y-2 pl-10 text-[15px] leading-[1.6] text-[#333333] sm:text-[16px]"
    />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol
      {...props}
      className="mt-4 mb-2.5 list-decimal space-y-2 pl-10 text-[15px] leading-[1.6] text-[#333333] sm:text-[16px]"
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
      className="my-6 border-l-2 border-black pl-5 text-[16px] italic leading-[1.6] text-[#333333]"
    />
  ),
  NutshellMedia: ({
    src,
    alt,
    aspect = "16/9",
  }: {
    src: string;
    alt: string;
    aspect?: "16/9" | "3/2" | "9/16";
  }) => (
    <figure
      className={
        aspect === "9/16"
          ? "relative mx-auto my-8 aspect-[9/16] w-full max-w-[340px] overflow-hidden rounded-[12px] bg-[#e6e5e5]"
          : aspect === "3/2"
            ? "relative mx-auto my-8 aspect-[3/2] w-full max-w-[614px] overflow-hidden rounded-[12px] bg-[#e6e5e5]"
            : "relative mx-auto my-8 aspect-video w-full max-w-[614px] overflow-hidden rounded-[12px] bg-[#e6e5e5]"
      }
    >
      <SkeletonImage
        src={src}
        alt={alt}
        fill
        loading="eager"
        skeletonTone="light"
        skeletonSize="md"
        sizes={aspect === "9/16" ? "340px" : "(min-width: 768px) 614px, 90vw"}
        className="object-cover"
      />
    </figure>
  ),
  NutshellVideo: ({
    id,
    title,
    src,
    poster,
    aspect = "16/9",
  }: {
    id: string;
    title: string;
    src: string;
    poster: string;
    aspect?: "16/9" | "9/16";
  }) => (
    <div
      className={
        aspect === "9/16"
          ? "mx-auto my-8 w-full max-w-[340px]"
          : "mx-auto my-8 w-full max-w-[614px]"
      }
    >
      <VideoPlayer
        video={{
          id,
          title,
          url: src,
          provider: "mp4",
          poster: {
            src: poster,
            alt: title,
            width: aspect === "9/16" ? 720 : 1600,
            height: aspect === "9/16" ? 1280 : 900,
          },
        }}
        aspectRatio={aspect}
        cleanPhoneFrame
        showCaption={false}
        className="rounded-[12px] border-0 bg-[#e6e5e5]"
      />
    </div>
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
    title: post.title,
    description: post.excerpt,
    path: `/journal/${post.slug}`,
  });
}

function ArticleSkeleton() {
  return (
    <div className="bg-white px-[5%] py-16">
      <div className="mx-auto max-w-[80rem] space-y-6">
        <div className="h-14 max-w-3xl rounded bg-[#e6e5e5]" />
        <div className="aspect-video w-full rounded-[20px] bg-[#e6e5e5]" />
      </div>
    </div>
  );
}

async function JournalArticleContent({ params }: JournalArticleProps) {
  const { slug } = await params;
  if (slug.includes("month-in-a-nutshell")) {
    redirect("/month-in-a-nutshell/november-edition");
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

      <article className="relative z-[1] bg-white px-[5%] text-black">
        <div className="mx-auto max-w-[80rem] pb-16 pt-16 md:pb-24 md:pt-24 lg:pt-28">
          <h1 className="text-[24px] font-semibold leading-[1.2] text-black sm:pb-5 sm:text-[2.25rem] sm:font-bold md:text-[2.75rem] lg:text-[48px]">
            {post.title}
          </h1>

          {/* Publish Date + Share Bar */}
          <div className="mt-8 flex w-full flex-col items-start sm:flex-row sm:items-end sm:justify-between md:mt-10 lg:mt-8">
            <p className="flex text-sm leading-[1.5] text-black max-[479px]:mb-4">
              <time dateTime={post.publishedAt}>{post.displayDate}</time>
            </p>
            <ShareButtons title={post.title} url={fullUrl} />
          </div>

          {/* Rounded-20 Cover Visual */}
          <div className="relative mt-12 w-full overflow-hidden rounded-[20px] bg-[#e6e5e5] pt-[56.25%] md:mt-[4.5rem] lg:mt-8 lg:pt-[50%]">
            <SkeletonImage
              src={post.coverImage.src}
              alt={post.coverImage.alt}
              fill
              priority
              loading="eager"
              skeletonTone="light"
              skeletonSize="lg"
              sizes="(min-width: 1440px) 1280px, 90vw"
              className="rounded-[20px] object-cover"
            />
          </div>

          {/* Clean Centered Prose Column */}
          <div className="mt-10 sm:mb-8 sm:px-[10%] md:mb-12 md:mt-14 lg:mb-0 lg:mt-16">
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
