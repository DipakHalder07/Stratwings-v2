import { getAllJournalPosts } from "@/lib/cms/journal";
import { createPageMetadata } from "@/lib/seo/metadata";
import { JournalExplorer } from "@/components/journal/JournalExplorer";
import { EditorialPageHero } from "@/components/shared/EditorialPageHero";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { CtaBand } from "@/components/shared/CtaBand";

export const metadata = createPageMetadata({
  title: "Journal & Month In A Nutshell",
  description:
    "Digital marketing playbooks, Reels retention frameworks, Local SEO guides, and monthly Month In A Nutshell recaps from the Stratwings team.",
  path: "/journal",
});

export default async function JournalPage() {
  const posts = await getAllJournalPosts();

  return (
    <GsapPageReveal className="bg-canvas">
      <EditorialPageHero
        align="center"
        lines={["Journal"]}
        subtitle="Playbooks, teardown essays, and our monthly Month In A Nutshell agency recap written by the strategists, editors, and engineers running campaigns across Siliguri and Bangalore."
      />

      <section className="pt-4 pb-16 md:pb-24">
        <div className="container-editorial">
          <JournalExplorer posts={posts} />
        </div>
      </section>

      <CtaBand
        eyebrow="Want a Teardown of Your Brand?"
        headline="Get a custom 15-point growth audit delivered in 48 hours."
        primaryLabel="Request Free Audit"
        primaryHref="/audit"
        secondaryLabel="Start a Project"
        secondaryHref="/contact"
      />
    </GsapPageReveal>
  );
}

