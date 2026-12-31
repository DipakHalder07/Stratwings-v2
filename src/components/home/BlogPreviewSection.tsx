import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EditorialBanner } from "@/components/shared/EditorialBanner";
import type { JournalPostSummary } from "@/types/home";

/** Latest blog posts. Case studies live in `MonthlySpotlightSection`. */
export function BlogPreviewSection({ posts }: { posts: JournalPostSummary[] }) {
  if (posts.length === 0) return null;

  return (
    <section className="relative z-[1] border-t border-black/10 bg-white py-16 md:py-20">
      <div className="container-editorial">
        <div className="flex items-end justify-between gap-4">
          <h2 data-gsap-split className="type-display-2 text-ink">
            From the blog
          </h2>
          <Link
            href="/journal"
            className="inline-flex shrink-0 items-center gap-2 border-b border-black/50 pb-1 font-display text-sm font-medium text-ink hover:border-black"
          >
            <span>All posts</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        <ul
          data-gsap-reveal
          aria-label="Latest blog posts"
          className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] md:mt-10 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible [&::-webkit-scrollbar]:hidden"
        >
          {posts.map((post) => (
            <li key={post.slug} className="w-[82%] shrink-0 snap-start md:w-auto">
              <Link href={`/journal/${post.slug}`} data-cursor-text="Read Post" className="block text-black">
                <EditorialBanner
                  heading={post.banner.heading}
                  label={post.category}
                  accentHex={post.banner.accentHex}
                  photo={{ ...post.coverImage, position: post.banner.position }}
                  sizes="(min-width: 768px) 20vw, 50vw"
                  className="rounded-[14px]"
                />
                <h3 className="mt-4 font-display text-[17px] font-medium leading-snug tracking-[-0.02em] text-ink sm:text-lg">
                  {post.title}
                </h3>
                <p className="mt-1.5 text-[13px] text-ink-muted">{post.readingTime}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
