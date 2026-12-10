import { getAllJournalPosts } from "@/lib/cms/journal";
import { createPageMetadata } from "@/lib/seo/metadata";
import { JournalExplorer } from "@/components/journal/JournalExplorer";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";

export const metadata = createPageMetadata({
  title: "Blog",
  description:
    "Digital marketing playbooks, Reels retention frameworks, Local SEO guides, and brand strategy insights from the Stratwings team.",
  path: "/journal",
});

export default async function JournalPage() {
  const posts = await getAllJournalPosts();

  return (
    <GsapPageReveal className="bg-white text-black">
      <section className="relative z-[1] flex flex-col items-start bg-white px-[5%] pt-[5%] pb-8">
        <h1 className="text-[28px] font-bold leading-[1.2] text-black sm:text-[37px] sm:leading-[1.3] lg:text-[48px] xl:leading-[1.2]">
          Blog
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-[1.6] text-[#555555] sm:text-base">
          Playbooks, Reels retention frameworks, local SEO guides, and brand growth lessons from our
          Siliguri and Bangalore teams.
        </p>
      </section>

      <JournalExplorer posts={posts} />
    </GsapPageReveal>
  );
}
