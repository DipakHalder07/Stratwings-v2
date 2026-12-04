import { SITE_CONFIG } from "@data/site";
import { createPageMetadata } from "@/lib/seo/metadata";
import { EditorialPageHero } from "@/components/shared/EditorialPageHero";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "How Stratwings Digital Marketing Agency collects, uses, and protects inquiry, audit, newsletter, and career application data.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <GsapPageReveal className="bg-canvas pb-20">
      <EditorialPageHero
        eyebrow="Legal · Last updated December 2026"
        lines={["Privacy Policy"]}
        subtitle={`${SITE_CONFIG.legalName} ("Stratwings", "we", "our") respects your privacy and handles business inquiry, audit, career, and newsletter information responsibly.`}
      />

      <div className="container-editorial max-w-4xl">
        <div
          data-gsap-stagger-group
          className="space-y-8 pt-2 text-sm leading-relaxed text-ink-secondary sm:text-[15px]"
        >
          <section>
            <h2 className="font-display text-xl font-bold text-ink">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              We collect only the details you voluntarily submit through our Contact, Free
              Audit, Quote Calculator, Newsletter, or Careers forms—such as your name, email,
              phone number, brand name, website/social handle, project brief, and uploaded
              resume files.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink">
              2. How We Use Your Data
            </h2>
            <p className="mt-2">
              Your details are used strictly to respond to project inquiries, prepare your
              requested brand audit or proposal, evaluate career applications, or send our
              monthly newsletter when explicitly requested. We never sell or rent your
              contact data to third-party brokers.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink">
              3. Analytics &amp; Cookies
            </h2>
            <p className="mt-2">
              When analytics env keys are enabled, we use privacy-respecting Google Analytics
              4 / Google Tag Manager event tracking (with IP anonymization) to understand
              aggregate page performance and conversion flows.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink">
              4. Data Deletion &amp; Contact
            </h2>
            <p className="mt-2">
              To access, correct, or request deletion of your submitted information or
              resume, email{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-semibold text-accent-ink underline"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </GsapPageReveal>
  );
}

