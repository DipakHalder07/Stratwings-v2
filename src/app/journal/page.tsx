import { getAllJournalPosts } from "@/lib/cms/journal";
import { createPageMetadata } from "@/lib/seo/metadata";
import { JournalExplorer } from "@/components/journal/JournalExplorer";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";

export const metadata = createPageMetadata({
  title: "Journal & Month In A Nutshell",
  description:
    "Digital marketing playbooks, Reels retention frameworks, Local SEO guides, and monthly Month In A Nutshell recaps from the Stratwings team.",
  path: "/journal",
});

export default async function JournalPage() {
  const posts = await getAllJournalPosts();

  return (
    <GsapPageReveal className="bg-white text-black">
      {/* Centered Editorial Title Matching Live Blogs Reference */}
      <section className="relative z-[1] flex flex-col items-center bg-white p-[5%] max-[479px]:py-[10%]">
        <h1 className="text-[24px] font-bold capitalize leading-[1.2] text-black sm:text-[37px] sm:leading-[1.4] md:text-[36px] lg:text-[48px] xl:leading-[1.3]">
          Journal
        </h1>
      </section>

      <JournalExplorer posts={posts} />
    </GsapPageReveal>
  );
}
