import fs from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { JournalPostSummary } from "@/types/home";

const JOURNAL_DIR = path.join(process.cwd(), "content", "journal");

export type JournalCategory =
  | "Strategy"
  | "Social Media"
  | "SEO & Web"
  | "Branding";

export interface JournalPost extends JournalPostSummary {
  /** Shorter title for search results; falls back to the article title. */
  seoTitle: string;
  author: string;
  authorRole: string;
  content: string;
}

function formatDisplayDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  if (!year || !month || !day) return isoDate;
  return `${months[month - 1] ?? "January"} ${day}, ${year}`;
}

/**
 * CMS-agnostic Blog repository reading local MDX files from /content/journal/*.mdx.
 */
export async function getAllJournalPosts(): Promise<JournalPost[]> {
  "use cache";
  cacheLife("hours");

  const files = await fs.readdir(JOURNAL_DIR);
  const mdxFiles = files.filter((file) => file.endsWith(".mdx"));

  const posts = await Promise.all(
    mdxFiles.map(async (filename) => {
      const slug = filename.replace(/\.mdx$/, "");
      const raw = await fs.readFile(path.join(JOURNAL_DIR, filename), "utf8");
      const { data, content } = matter(raw);
      const stats = readingTime(content);

      const publishedAt = String(data.publishedAt ?? "2026-11-01");
      const coverSrc = String(
        data.coverImage ?? "/images/cases/designwale-film-1.jpg"
      );

      return {
        slug,
        title: String(data.title ?? slug),
        seoTitle: String(data.seoTitle ?? data.title ?? slug),
        excerpt: String(data.excerpt ?? ""),
        category: (data.category as JournalCategory) ?? "Strategy",
        publishedAt,
        displayDate: formatDisplayDate(publishedAt),
        readingTime: stats.text,
        featured: Boolean(data.featured),
        author: String(data.author ?? "Stratwings Editorial Desk"),
        authorRole: String(data.authorRole ?? "Stratwings"),
        coverImage: {
          src: coverSrc,
          alt: String(data.coverAlt ?? data.title ?? slug),
          width: 1600,
          height: 900,
        },
        banner: {
          heading: String(data.bannerHeading ?? data.title ?? slug),
          accentHex: String(data.bannerAccent ?? "#2257EB"),
          position: data.bannerPosition ? String(data.bannerPosition) : undefined,
        },
        content,
      } satisfies JournalPost;
    })
  );

  return posts.sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export async function getJournalPostBySlug(
  slug: string
): Promise<JournalPost | undefined> {
  const posts = await getAllJournalPosts();
  return posts.find((post) => post.slug === slug);
}

export async function getLatestJournalSummaries(
  limit = 3
): Promise<JournalPostSummary[]> {
  const posts = await getAllJournalPosts();
  return posts.slice(0, limit).map((post) => ({
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    publishedAt: post.publishedAt,
    displayDate: post.displayDate,
    readingTime: post.readingTime,
    featured: post.featured,
    coverImage: post.coverImage,
    banner: post.banner,
  }));
}
