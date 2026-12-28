import Link from "next/link";
import { getAllServices } from "@/lib/cms/services";
import { createPageMetadata } from "@/lib/seo/metadata";
import { Button } from "@/components/ui/button";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { EditorialPageHero } from "@/components/shared/EditorialPageHero";
import { ServicesShowcase } from "@/components/services/ServicesShowcase";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { JsonLd } from "@/components/shared/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";

export const metadata = createPageMetadata({
  title: "Digital Marketing Services in Siliguri",
  description:
    "Social media marketing, SEO, paid ads, websites, branding, content, email and WhatsApp marketing, and analytics from one team at Stratwings in Siliguri.",
  path: "/services",
});

const WORK_RHYTHM = [
  {
    when: "Week 1",
    title: "Audit, tracking and plan",
    desc: "We fix your tracking, check local competitors, and agree on the one number that matters most to your business.",
  },
  {
    when: "Weeks 2 to 4",
    title: "Production and launch",
    desc: "Shoots, Reels, design, landing pages, and the first set of ads go live.",
  },
  {
    when: "Every month",
    title: "Test, cut and scale",
    desc: "We test new creative, stop what is not working, and move budget to what is. You get a plain-English report.",
  },
];

export default async function ServicesOverviewPage() {
  const services = await getAllServices();

  return (
    <GsapPageReveal className="bg-canvas">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <EditorialPageHero
        lines={["Eight digital marketing services.", "One team in Siliguri."]}
        showHairline={false}
        subtitle="Your strategist, designer, developer, ads manager, and film crew work under one roof, so every channel follows the same plan."
        actions={
          <>
            <Button asChild variant="primary" size="md">
              <Link href="/pricing">
                <span>Estimate Project Cost</span>
                <ElongatedArrow />
              </Link>
            </Button>
            <Button asChild variant="outline" size="md">
              <Link href="/audit">
                <span>Request Free Audit</span>
                <ElongatedArrow />
              </Link>
            </Button>
          </>
        }
      />

      <ServicesShowcase services={services} />

      <section className="border-t border-line bg-white py-14 text-ink md:py-20">
        <div className="container-editorial">
          <SectionHeading title="How the work runs each month." className="mb-8 md:mb-12" />
          <ol data-gsap-stagger-group className="grid md:grid-cols-3 md:gap-10">
            {WORK_RHYTHM.map((phase) => (
              <li
                key={phase.when}
                data-gsap-stagger-item
                className="border-t border-ink py-6 md:pt-7 md:pb-0"
              >
                <h3 className="font-display text-[28px] leading-tight font-semibold tracking-[-0.03em] text-ink lg:text-[34px]">
                  {phase.when}
                </h3>
                <p className="mt-3 font-display text-base font-semibold text-ink md:mt-5">
                  {phase.title}
                </p>
                <p className="mt-1.5 max-w-[380px] text-[15px] leading-relaxed text-ink-secondary">
                  {phase.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </GsapPageReveal>
  );
}
