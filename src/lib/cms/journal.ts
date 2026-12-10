import fs from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { JournalPostSummary } from "@/types/home";

const JOURNAL_DIR = path.join(process.cwd(), "content", "journal");

export type JournalCategory =
  | "Month in a Nutshell"
  | "Strategy"
  | "Social Media"
  | "SEO & Web"
  | "Branding";

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface JournalPost extends JournalPostSummary {
  author: string;
  authorRole: string;
  content: string;
  toc: TocHeading[];
  monthlyRef?: string;
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[`*_~()[\]{}:;"'.,!?/\\&#+]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function extractToc(markdown: string): TocHeading[] {
  const headings: TocHeading[] = [];
  const lines = markdown.split("\n");
  for (const line of lines) {
    const match = line.match(/^(#{2,3})\s+(.+)$/);
    if (!match) continue;
    const level = match[1].length as 2 | 3;
    const text = match[2].replace(/\*\*/g, "").trim();
    headings.push({
      id: slugifyHeading(text),
      text,
      level,
    });
  }
  return headings;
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
 * CMS-agnostic Journal repository reading local MDX files from /content/journal/*.mdx.
 * Swap to Sanity Portable Text / GROQ later without touching any page or UI component.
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
      const coverSrc = String(data.coverImage ?? "/images/placeholders/studio-editorial.jpg");

      return {
        slug,
        title: String(data.title ?? slug),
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
        content,
        toc: extractToc(content),
        monthlyRef: data.monthlyRef ? String(data.monthlyRef) : undefined,
      } satisfies JournalPost;
    })
  );

  return posts
    .filter((post) => post.category !== "Month in a Nutshell")
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export async function getJournalPostBySlug(slug: string): Promise<JournalPost | undefined> {
  const posts = await getAllJournalPosts();
  return posts.find((post) => post.slug === slug);
}

export async function getLatestJournalSummaries(limit = 3): Promise<JournalPostSummary[]> {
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
  }));
}

export async function getRelatedJournalPosts(
  currentSlug: string,
  category: JournalCategory,
  limit = 2
): Promise<JournalPostSummary[]> {
  const posts = await getAllJournalPosts();
  const others = posts.filter((p) => p.slug !== currentSlug);
  const sameCat = others.filter((p) => p.category === category);
  const remaining = others.filter((p) => p.category !== category);
  return [...sameCat, ...remaining].slice(0, limit);
}
