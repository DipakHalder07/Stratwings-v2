import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EditorialBanner } from "@/components/shared/EditorialBanner";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import type { JournalPostSummary } from "@/types/home";

/** Latest 2 blog articles in the horizontal editorial card strip. */
export function BlogPreviewSection({ posts }: { posts: JournalPostSummary[] }) {
  const featuredPosts = posts.slice(0, 2);
  if (featuredPosts.length === 0) return null;

  return (
    <section className="relative z-[1] bg-white py-16 md:py-20">
      <div className="container-editorial">
        <div className="mb-4 flex items-end justify-between gap-4">
          <h2 data-gsap-split className="type-display-2 text-ink">
            From the Blog
          </h2>
          <Link
            href="/journal"
            className="inline-flex shrink-0 items-center gap-2 border-b border-black/50 pb-1 font-display text-sm font-medium text-ink hover:border-black dark:border-white/40 dark:hover:border-white"
          >
            <span>All Posts</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        <ul
          data-gsap-reveal
          aria-label="Latest blog articles"
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pt-2 [scrollbar-width:none] md:gap-14 md:pt-0 [&::-webkit-scrollbar]:hidden"
        >
          {featuredPosts.map((post) => (
            <li
              key={post.slug}
              className="w-[85%] shrink-0 snap-start border-b border-[#D4D8DD] dark:border-white/12 min-[600px]:w-[calc((100%-1rem)/2)] md:w-[calc((100%-3.5rem)/2)]"
            >
              <Link
                href={`/journal/${post.slug}`}
                data-cursor-text="Read Blog Article"
                className="flex flex-col gap-4 py-6 text-black xl:flex-row xl:items-center xl:gap-7 xl:py-10"
              >
                <EditorialBanner
                  heading={post.banner.heading}
                  label={post.category}
                  accentHex={post.banner.accentHex}
                  photo={{ ...post.coverImage, position: post.banner.position }}
                  sizes="(min-width: 1280px) 300px, (min-width: 600px) 28vw, 55vw"
                  className="shrink-0 rounded-xl xl:w-[300px]"
                />

                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-lg font-medium leading-snug tracking-[-0.02em] text-ink sm:text-xl">
                    {post.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-medium text-ink-muted">
                    {post.category} · {post.readingTime}
                  </p>
                </div>

                <ElongatedArrow className="hidden shrink-0 text-ink xl:ml-auto xl:block" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
