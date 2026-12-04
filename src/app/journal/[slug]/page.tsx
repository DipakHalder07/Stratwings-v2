import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { ArrowLeft, ArrowRight, Clock, Calendar } from "lucide-react";
import {
  getAllJournalPosts,
  getJournalPostBySlug,
  getRelatedJournalPosts,
} from "@/lib/cms/journal";
import { createPageMetadata } from "@/lib/seo/metadata";
import { getSiteUrl } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { ShareButtons } from "@/components/journal/ShareButtons";
import { ReadingProgressBar } from "@/components/journal/ReadingProgressBar";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { CtaBand } from "@/components/shared/CtaBand";
import { JsonLd } from "@/components/shared/JsonLd";
import { buildArticleJsonLd, buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";

interface JournalArticleProps {
  params: Promise<{ slug: string }>;
}

const mdxComponents = {
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      {...props}
      className="mt-10 scroll-mt-24 font-display text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]"
    />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      {...props}
      className="mt-7 scroll-mt-24 font-display text-xl font-bold tracking-tight text-ink"
    />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p {...props} className="mt-4 text-base leading-[1.8] text-ink-secondary" />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul
      {...props}
      className="mt-4 list-disc space-y-2 pl-6 text-base leading-[1.75] text-ink-secondary"
    />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol
      {...props}
      className="mt-4 list-decimal space-y-2 pl-6 text-base leading-[1.75] text-ink-secondary"
    />
  ),
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong {...props} className="font-semibold text-ink" />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
    const href = props.href ?? "#";
    if (href.startsWith("/")) {
      return (
        <Link
          href={href}
          className="font-semibold text-accent-ink underline underline-offset-4 hover:text-ink"
        >
          {props.children}
        </Link>
      );
    }
    return (
      <a
        {...props}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-accent-ink underline underline-offset-4 hover:text-ink"
      />
    );
  },
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      {...props}
      className="my-6 rounded-2xl border-l-4 border-accent bg-surface px-6 py-4 font-display text-lg font-medium text-ink"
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
      description: "Requested Stratwings Journal article could not be found.",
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
    <div className="bg-canvas py-16">
      <div className="container-editorial space-y-6">
        <div className="h-6 w-32 rounded-full bg-subtle" />
        <div className="h-24 max-w-3xl rounded-2xl bg-subtle" />
        <div className="aspect-[16/9] max-w-4xl rounded-3xl bg-subtle" />
      </div>
    </div>
  );
}

async function JournalArticleContent({ params }: JournalArticleProps) {
  const { slug } = await params;
  const post = await getJournalPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = await getRelatedJournalPosts(post.slug, post.category, 2);
  const fullUrl = `${getSiteUrl()}/journal/${post.slug}`;

  return (
    <GsapPageReveal className="bg-canvas">
      <ReadingProgressBar />
      <JsonLd data={buildArticleJsonLd(post)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Journal", path: "/journal" },
          { name: post.title, path: `/journal/${post.slug}` },
        ])}
      />

      {/* Article Header */}
      <article>
        <header className="border-b border-line pt-10 pb-12 md:pt-14 md:pb-14">
          <div className="container-editorial">
            <Link
              href="/journal"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Journal</span>
            </Link>

            <div className="mt-6 max-w-4xl">
              <Badge variant="accentSoft">{post.category}</Badge>
              <h1 className="type-hero mt-4 text-ink">
                <span className="block overflow-hidden pb-[0.06em]">
                  <span data-gsap-line className="block">
                    {post.title}
                  </span>
                </span>
              </h1>
              <p data-gsap-hero-fade className="type-lead mt-4 text-ink-secondary">
                {post.excerpt}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                <div className="flex flex-wrap items-center gap-4 text-sm text-ink-secondary">
                  <div>
                    <p className="font-display font-bold text-ink">{post.author}</p>
                    <p className="text-xs text-ink-muted">{post.authorRole}</p>
                  </div>
                  <span aria-hidden="true" className="text-line">
                    |
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium">
                    <Calendar className="h-3.5 w-3.5 text-accent-ink" aria-hidden="true" />
                    {post.displayDate}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium">
                    <Clock className="h-3.5 w-3.5 text-accent-ink" aria-hidden="true" />
                    {post.readingTime}
                  </span>
                </div>

                <ShareButtons title={post.title} url={fullUrl} />
              </div>
            </div>

            <div
              data-gsap-clip
              className="mt-8 overflow-hidden rounded-[2rem] border border-line bg-dark"
            >
              <Image
                src={post.coverImage.src}
                alt={post.coverImage.alt}
                width={post.coverImage.width}
                height={post.coverImage.height}
                priority
                sizes="(max-width: 1440px) 100vw, 1320px"
                className="aspect-[16/9] max-h-[540px] w-full object-cover"
              />
            </div>
          </div>
        </header>

        {/* Body + Sticky Table of Contents */}
        <div className="container-editorial py-14 md:py-20">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Table of Contents */}
            {post.toc.length > 0 ? (
              <aside className="lg:col-span-4">
                <div className="sticky top-24 rounded-2xl border border-line bg-surface p-6">
                  <p className="type-eyebrow text-accent-ink">Table of Contents</p>
                  <nav aria-label="Article table of contents" className="mt-4">
                    <ul className="space-y-2.5 text-sm">
                      {post.toc.map((heading) => (
                        <li
                          key={heading.id}
                          className={heading.level === 3 ? "pl-3.5" : undefined}
                        >
                          <a
                            href={`#${heading.id}`}
                            className="block leading-snug text-ink-secondary transition-colors hover:text-accent-ink"
                          >
                            {heading.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              </aside>
            ) : null}

            {/* MDX Article Content */}
            <div className={post.toc.length > 0 ? "lg:col-span-8" : "mx-auto max-w-3xl lg:col-span-12"}>
              <div className="max-w-none">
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

              <div className="mt-12 border-t border-line pt-6">
                <ShareButtons title={post.title} url={fullUrl} />
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 ? (
        <section className="border-t border-line bg-surface py-16">
          <div className="container-editorial">
            <div className="mb-8 flex items-center justify-between gap-4">
              <h2 className="type-display-3 text-ink">Keep Reading</h2>
              <Link
                href="/journal"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline"
              >
                <span>All Journal Posts</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div data-gsap-stagger-group className="grid gap-6 md:grid-cols-2">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.slug}
                  data-gsap-stagger-item
                  href={`/journal/${rel.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-line bg-canvas p-6 transition-colors hover:border-ink"
                >
                  <div>
                    <span className="text-xs font-semibold text-accent-ink">
                      {rel.category} · {rel.readingTime}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold text-ink group-hover:text-accent-ink">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-secondary">{rel.excerpt}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-ink group-hover:text-accent-ink">
                    <span>Read article</span>
                    <ElongatedArrow />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand
        eyebrow="Put This Playbook Into Action"
        headline="Want our Siliguri & Bangalore team to execute this for your brand?"
        primaryLabel="Start a Project"
        primaryHref="/contact"
        secondaryLabel="Request Free Audit"
        secondaryHref="/audit"
      />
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

