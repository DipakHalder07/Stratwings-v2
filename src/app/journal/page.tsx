import { getAllJournalPosts } from "@/lib/cms/journal";
import { createPageMetadata } from "@/lib/seo/metadata";
import { JournalExplorer } from "@/components/journal/JournalExplorer";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { JsonLd } from "@/components/shared/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";

export const metadata = createPageMetadata({
  title: "Digital Marketing Blog & Guides",
  description:
    "Practical guides on local SEO, Instagram Reels, brand storytelling, and digital marketing for Indian businesses, from the Stratwings team in Siliguri.",
  path: "/journal",
});

export default async function JournalPage() {
  const posts = await getAllJournalPosts();

  return (
    <GsapPageReveal className="bg-white text-black">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/journal" },
        ])}
      />
      <section className="container-editorial relative z-[1] flex flex-col items-start bg-white pt-10 pb-8 sm:pt-14">
        <h1 className="text-[28px] font-bold leading-[1.2] text-black sm:text-[37px] sm:leading-[1.3] lg:text-[48px] xl:leading-[1.2]">
          Blog
        </h1>
        <p data-gsap-hero-fade className="mt-3 max-w-2xl text-[15px] leading-[1.6] text-[#555555] sm:text-base">
          Practical guides on local SEO, Instagram Reels, brand storytelling, and digital marketing
          from our team in Siliguri.
        </p>
      </section>

      <JournalExplorer posts={posts} />
    </GsapPageReveal>
  );
}
