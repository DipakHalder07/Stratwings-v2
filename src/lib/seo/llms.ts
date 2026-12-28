import { cacheLife } from "next/cache";
import { CLIENTS } from "@data/clients";
import { AGENCY_FAQ_CATEGORIES } from "@data/faqs";
import { AGENCY_SHOWREEL } from "@data/home";
import { getAllNutshellEditions } from "@data/nutshell";
import { CALCULATOR_SERVICES, PRICING_PACKAGES } from "@data/pricing";
import { SERVICES } from "@data/services";
import { SITE_CONFIG } from "@data/site";
import { TEAM_MEMBERS } from "@data/team";
import { getAllJournalPosts } from "@/lib/cms/journal";
import { getSiteUrl } from "@/lib/utils";

function resolveAbsolute(urlOrPath: string, siteUrl: string): string {
  if (/^https?:\/\//i.test(urlOrPath)) return urlOrPath;
  return `${siteUrl}${urlOrPath.startsWith("/") ? urlOrPath : `/${urlOrPath}`}`;
}

/**
 * Generates `/llms.txt` Markdown index following the llmstxt.org standard.
 */
export async function buildLlmsIndexMarkdown(): Promise<string> {
  "use cache";
  cacheLife("hours");

  const siteUrl = getSiteUrl();
  const [posts] = await Promise.all([getAllJournalPosts()]);
  const founders = TEAM_MEMBERS.filter(
    (m) => ["Founder", "Co-Founder", "CEO", "CTO"].includes(m.role)
  )
    .map((m) => m.name)
    .join(" and ");
  const studio = SITE_CONFIG.offices[0];

  const lines: string[] = [
    `# ${SITE_CONFIG.name}`,
    "",
    `> ${SITE_CONFIG.description}`,
    "",
    `Founded in ${SITE_CONFIG.foundedYear} by ${founders}, Stratwings operates from ${studio?.addressLine1}, ${studio?.addressLine2}, ${studio?.cityStateZip}. It is a full-service digital marketing agency covering social media marketing, SEO, paid ads, website development, branding, content marketing, email and WhatsApp automation, and analytics, with its own in-house film, Reels, and 3D CGI production. It serves brands in Siliguri, North Bengal, Kolkata, and across India.`,
    "",
    `- Studio Showreel: ${AGENCY_SHOWREEL.url}`,
    `- Contact Email: ${SITE_CONFIG.email}`,
    `- Phone / WhatsApp: ${SITE_CONFIG.phoneDisplay}`,
    `- Booking URL: ${SITE_CONFIG.bookingUrl}`,
    `- Instagram: https://www.instagram.com/stratwings/`,
    `- Full Machine-Readable Dossier: ${siteUrl}/llms-full.txt`,
    "",
    "## Core Pages",
    "",
    `- [Home](${siteUrl}): Agency overview, showreel, core services (social media and films, websites and SEO, ads and branding), featured Reels, and client roster.`,
    `- [Work & Case Studies](${siteUrl}/work): Filterable portfolio of hospitality, restaurant, bridal, nightlife, and commercial production engagements.`,
    `- [Video & Reels Production Portfolio](${siteUrl}/work/videos): 16:9 commercial brand films, 3D CGI campaigns, and 9:16 vertical Reels.`,
    `- [Website Showcase Portfolio](${siteUrl}/work/websites): Fast Next.js and commerce flagships supporting conversion and direct bookings.`,
    `- [Brand Identity & Social Posts](${siteUrl}/work/brand-posts): Visual identities, packaging, bridal lookbooks, and social campaign systems.`,
    `- [All Services](${siteUrl}/services): Overview of all 8 digital marketing services.`,
    `- [About Stratwings](${siteUrl}/about): Studio values, story, Co-Founders letter, and team culture in Siliguri.`,
    `- [Pricing & Quote Calculator](${siteUrl}/pricing): Monthly digital marketing packages (INR) and custom project scoping calculator.`,
    `- [Free Digital Marketing Audit](${siteUrl}/audit): Complimentary 15-point content, branding, website, and lead-flow review within 48 hours.`,
    `- [Frequently Asked Questions](${siteUrl}/faq): Answers on shoots across India, onboarding timelines, ad-account ownership, and retainers.`,
    `- [Contact Studio](${siteUrl}/contact): Direct inquiry brief, email, phone, and WhatsApp channels.`,
    "",
    "## Digital Marketing Services",
    "",
    ...SERVICES.map(
      (service) =>
        `- [${service.title}](${siteUrl}/services/${service.slug}): ${service.shortSummary} (${service.startingPriceLabel})`
    ),
    "",
    "## Case Studies",
    "",
    ...CLIENTS.map(
      (client) =>
        `- [${client.name} — ${client.headlineResult}](${siteUrl}/work/${client.slug}): ${client.industryLabel} in ${client.location}. Key result/scope: ${client.keyStat.value} (${client.keyStat.label}).${client.isSampleData ? " [Illustrative benchmark metrics]" : ""}`
    ),
    "",
    "## Editorial Playbooks & Monthly Highlights",
    "",
    `- [Wings of the Month Archive](${siteUrl}/wings-of-the-month): Monthly wrap-ups spotlighting standout films, Reels, CGI campaigns, and brand launches.`,
    ...posts.map(
      (post) =>
        `- [${post.title}](${siteUrl}/journal/${post.slug}): ${post.excerpt} (${post.displayDate})`
    ),
    "",
    "## Optional",
    "",
    `- [Full Knowledge Base (llms-full.txt)](${siteUrl}/llms-full.txt): Complete structured text export including full case studies, FAQs, pricing tiers, deliverables, and blog articles.`,
    `- [Sitemap XML](${siteUrl}/sitemap.xml): Full canonical URL index.`,
  ];

  return lines.join("\n");
}

/**
 * Generates `/llms-full.txt` comprehensive Markdown context for AI search & RAG engines.
 */
export async function buildLlmsFullMarkdown(): Promise<string> {
  "use cache";
  cacheLife("hours");

  const siteUrl = getSiteUrl();
  const [posts] = await Promise.all([getAllJournalPosts()]);
  const editions = getAllNutshellEditions();
  const studio = SITE_CONFIG.offices[0];

  const lines: string[] = [
    `# ${SITE_CONFIG.name}: ${SITE_CONFIG.descriptor} (Complete Context)`,
    "",
    `> ${SITE_CONFIG.description}`,
    "",
    `Canonical URL: ${siteUrl}`,
    `Short Index: ${siteUrl}/llms.txt`,
    "",
    "## 1. Studio Profile & Contact",
    "",
    `- Brand Name: ${SITE_CONFIG.name}`,
    `- What It Is: ${SITE_CONFIG.descriptor}`,
    `- Founded: ${SITE_CONFIG.foundedYear}`,
    `- Primary Positioning: Full-service digital marketing agency offering social media marketing, SEO, Google and Meta ads, website design and development, branding, content marketing, email and WhatsApp automation, and analytics, with in-house production of brand films, Reels, and 3D CGI.`,
    `- Studio HQ: ${studio?.addressLine1}, ${studio?.addressLine2}, ${studio?.cityStateZip}`,
    `- Service Coverage: On-location shoots across Siliguri, North Bengal, Kolkata, and pan-India destination properties; digital strategy, websites, and paid media nationwide.`,
    `- Opening Hours: Monday to Saturday, 10:00 AM to 7:00 PM IST`,
    `- Email: ${SITE_CONFIG.email}`,
    `- Phone / WhatsApp: ${SITE_CONFIG.phoneDisplay}`,
    `- Discovery Call Booking: ${SITE_CONFIG.bookingUrl}`,
    `- Showreel Video: ${AGENCY_SHOWREEL.url}`,
    "",
    "### Leadership",
    "",
    ...TEAM_MEMBERS.filter(
      (m) => ["Founder", "Co-Founder", "CEO", "CTO"].includes(m.role)
    ).map(
      (leader) => `- **${leader.name}** (${leader.role}): ${leader.bio}`
    ),
    "",
    "## 2. Services & Capabilities",
    "",
  ];

  for (const service of SERVICES) {
    lines.push(`### ${service.title} (${siteUrl}/services/${service.slug})`);
    lines.push(`- Starting Investment: ${service.startingPriceLabel}`);
    lines.push(`- Summary: ${service.overview}`);
    lines.push(`- Core Deliverables: ${service.deliverables.join("; ")}`);
    if (service.faqs.length > 0) {
      lines.push("- Key FAQs:");
      for (const faq of service.faqs) {
        lines.push(`  - Q: ${faq.question} A: ${faq.answer}`);
      }
    }
    lines.push("");
  }

  lines.push("## 3. Monthly Retainer Tiers & Project Scoping (INR)", "");
  for (const pkg of PRICING_PACKAGES) {
    lines.push(`### ${pkg.name} — ${pkg.monthlyInrLabel}`);
    lines.push(`- Overview: ${pkg.tagline}`);
    lines.push(`- Ideal For: ${pkg.idealFor}`);
    lines.push(`- Included: ${pkg.features.join(" | ")}`);
    lines.push("");
  }

  lines.push("### Indicative Service Ranges", "");
  for (const calc of CALCULATOR_SERVICES) {
    lines.push(
      `- **${calc.label}** (${calc.billingType}): INR ${calc.minInr.toLocaleString("en-IN")} – ${calc.maxInr.toLocaleString("en-IN")} — ${calc.description}`
    );
  }
  lines.push("");

  lines.push("## 4. Client Case Studies & Filmography", "");
  for (const client of CLIENTS) {
    lines.push(`### ${client.name} (${siteUrl}/work/${client.slug})`);
    lines.push(`- Industry: ${client.industryLabel}`);
    lines.push(`- Location: ${client.location}`);
    lines.push(`- Headline: ${client.headlineResult}`);
    lines.push(`- Key Stat: ${client.keyStat.value} — ${client.keyStat.label}`);
    if (client.isSampleData) {
      lines.push("- Note: Quantitative metrics on this case study are marked as illustrative sample figures pending verified client sign-off.");
    }
    lines.push(`- Brief: ${client.brief}`);
    lines.push(`- Challenge: ${client.challenge}`);
    lines.push(`- Approach: ${client.approach}`);
    const brandFilms = [
      ...(client.documentaryVideo ? [client.documentaryVideo] : []),
      ...(client.commercialFilms ?? []),
    ];
    if (brandFilms.length > 0) {
      lines.push(
        `- Brand Films (${brandFilms.length}): ${brandFilms
          .map((film) => `"${film.title}" (${resolveAbsolute(film.url, siteUrl)})`)
          .join("; ")}`
      );
    }
    if (client.reels.length > 0) {
      lines.push(
        `- Reels Produced (${client.reels.length}): ${client.reels
          .map((r) => `"${r.title}" (${resolveAbsolute(r.url, siteUrl)})`)
          .join("; ")}`
      );
    }
    lines.push("");
  }

  lines.push("## 5. Frequently Asked Questions", "");
  for (const category of AGENCY_FAQ_CATEGORIES) {
    lines.push(`### ${category.title}`);
    for (const item of category.items) {
      lines.push(`- **${item.question}** ${item.answer}`);
    }
    lines.push("");
  }

  lines.push("## 6. Wings of the Month Editions", "");
  for (const edition of editions) {
    lines.push(
      `- [${edition.displayMonth}: ${edition.title}](${siteUrl}/wings-of-the-month/${edition.slug}): ${edition.excerpt}`
    );
  }
  lines.push("");

  lines.push("## 7. Published Blog Playbooks", "");
  for (const post of posts) {
    const cleanBody = post.content
      .replace(/^#+\s*/gm, "#### ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
    lines.push(`### ${post.title} (${siteUrl}/journal/${post.slug})`);
    lines.push(`- Category: ${post.category} | Published: ${post.publishedAt} | By: ${post.author}`);
    lines.push(`- Excerpt: ${post.excerpt}`);
    lines.push("");
    lines.push(cleanBody);
    lines.push("");
  }

  return lines.join("\n");
}

