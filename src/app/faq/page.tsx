import { AGENCY_FAQ_CATEGORIES } from "@data/faqs";
import { createPageMetadata } from "@/lib/seo/metadata";
import { buildFaqPageJsonLd } from "@/lib/seo/jsonld";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { EditorialPageHero } from "@/components/shared/EditorialPageHero";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { CtaBand } from "@/components/shared/CtaBand";
import { JsonLd } from "@/components/shared/JsonLd";

export const metadata = createPageMetadata({
  title: "Frequently Asked Questions (FAQ)",
  description:
    "Answers to common questions about Stratwings retainers, on-location Reels shoots in Siliguri and Bangalore, pricing, ad spend transparency, and website builds.",
  path: "/faq",
});

export default function FaqPage() {
  const allFaqs = AGENCY_FAQ_CATEGORIES.flatMap((cat) => cat.items);

  return (
    <GsapPageReveal className="bg-canvas">
      <JsonLd data={buildFaqPageJsonLd(allFaqs)} />

      <EditorialPageHero
        eyebrow="Frequently Asked Questions"
        lines={["Straight answers before", "we start building together."]}
        subtitle="Everything founders ask about onboarding, on-site shoots, timelines, ad-account ownership, and pricing across our Siliguri and Bangalore studios."
      />

      <section className="pt-4 pb-16 md:pb-24">
        <div className="container-editorial space-y-16">
          {AGENCY_FAQ_CATEGORIES.map((category) => (
            <div
              key={category.title}
              data-gsap-reveal
              className="grid gap-8 border-b border-line pb-14 last:border-b-0 last:pb-0 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <h2 className="type-display-3 text-ink">{category.title}</h2>
              </div>
              <div className="lg:col-span-8">
                <FaqAccordion items={category.items} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBand
        eyebrow="Still Have a Question?"
        headline="Message our team directly and get a straight answer today."
        primaryLabel="Contact Stratwings"
        primaryHref="/contact"
        secondaryLabel="Request Free Audit"
        secondaryHref="/audit"
      />
    </GsapPageReveal>
  );
}
