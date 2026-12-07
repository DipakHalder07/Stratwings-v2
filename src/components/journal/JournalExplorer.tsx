"use client";

import Link from "next/link";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import type { JournalPostSummary } from "@/types/home";

interface JournalExplorerProps {
  posts: JournalPostSummary[];
}

export function JournalExplorer({ posts }: JournalExplorerProps) {
  return (
    <section aria-label="Journal posts" className="relative z-[1] bg-white px-[5%]">
      <div className="pb-[5%] max-[479px]:mt-5 xl:pb-[5%]">
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, idx) => (
            <li
              key={post.slug}
              className="flex flex-col items-center sm:px-[5px] sm:py-2.5 xl:items-start"
            >
              <Link
                href={`/journal/${post.slug}`}
                data-cursor-text="Read Now"
                className="w-full max-w-full text-black"
              >
                <span className="relative block overflow-hidden rounded-[10px] bg-[#e6e5e5]">
                  <SkeletonImage
                    src={post.coverImage.src}
                    alt={post.coverImage.alt}
                    width={post.coverImage.width}
                    height={post.coverImage.height}
                    loading={idx < 3 ? "eager" : "lazy"}
                    skeletonTone="light"
                    skeletonSize="md"
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                    className="aspect-video h-auto w-full rounded-[10px] object-cover"
                  />
                </span>

                <h2 className="py-2.5 text-base font-normal leading-[1.2] text-black sm:leading-[1.4] xl:pb-0">
                  {post.title}
                </h2>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
