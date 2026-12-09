export interface CareerRole {
  slug: string;
  title: string;
  department: "Creative & Reels" | "Performance & SEO" | "Engineering & Design" | "Client Growth";
  location: "Siliguri" | "Bangalore" | "Siliguri / Hybrid" | "Bangalore / Hybrid";
  type: "Full-Time" | "Full-Time / Internship";
  experience: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

export const OPEN_ROLES: CareerRole[] = [
  {
    slug: "performance-marketer",
    title: "Performance Marketer",
    department: "Performance & SEO",
    location: "Siliguri",
    type: "Full-Time",
    experience: "1–3 years",
    summary:
      "Plan, launch, and scale ROAS-focused Meta and Google Search campaigns for hospitality, retail, real estate, and D2C brands from our Siliguri studio.",
    responsibilities: [
      "Manage monthly Meta Ads, Click-to-WhatsApp, and Google Search media budgets",
      "Run structured creative testing sprints with our content and art direction team",
      "Build clear weekly CPL, ROAS, and booking pipeline reports for partner founders",
    ],
    requirements: [
      "Hands-on track record scaling Meta Ads and Google Search lead or sales funnels",
      "Strong grasp of funnel attribution, landing-page CRO, and audience testing",
      "In-office collaboration at our Siliguri studio",
    ],
  },
  {
    slug: "content-creator",
    title: "Content Creator",
    department: "Creative & Reels",
    location: "Siliguri",
    type: "Full-Time",
    experience: "1–3 years",
    summary:
      "Concept, script, shoot, and direct high-retention Reels, brand storytelling films, and on-location shoots for flagship clients across East India.",
    responsibilities: [
      "Develop hooks, scripts, and shot lists for hospitality, retail, FMCG, and events",
      "Direct on-site shoots and collaborate with editors on pacing and sound design",
      "Stay ahead of regional cultural moments, festive campaigns, and organic trends",
    ],
    requirements: [
      "Strong portfolio of Instagram Reels, short-form commercials, or branded stories",
      "Comfortable on camera, behind the lens, and directing client teams on set",
      "Based in or ready to work in-office at our Siliguri studio",
    ],
  },
  {
    slug: "art-director",
    title: "Art Director",
    department: "Creative & Reels",
    location: "Siliguri",
    type: "Full-Time",
    experience: "2–4 years",
    summary:
      "Lead visual direction across brand identities, festive campaigns, packaging, editorial Instagram carousels, and commercial key visuals.",
    responsibilities: [
      "Own campaign art direction from moodboards and typography to final delivery",
      "Design bold brand worlds, print collateral, menus, and high-save social systems",
      "Mentor junior designers and partner closely with motion and web teams",
    ],
    requirements: [
      "Portfolio demonstrating sharp typography, original concepts, and brand craft",
      "Mastery of Figma, Illustrator, and Photoshop",
      "In-office role at our Siliguri studio",
    ],
  },
  {
    slug: "marketing-intern",
    title: "Marketing Intern",
    department: "Client Growth",
    location: "Siliguri",
    type: "Full-Time / Internship",
    experience: "0–1 year",
    summary:
      "Join our Siliguri studio floor to support live client campaigns, social calendars, shoot prep, research, and performance reporting.",
    responsibilities: [
      "Assist strategists with competitor audits, trend decks, and content calendars",
      "Support on-location shoots, community management, and campaign launch checklists",
      "Learn end-to-end brand storytelling, Reels production, and paid social fundamentals",
    ],
    requirements: [
      "Curious, detail-oriented, and obsessed with great digital storytelling",
      "Clear written communication in English and Hindi (Bengali is a plus)",
      "Available for an in-office internship in Siliguri",
    ],
  },
  {
    slug: "nextjs-frontend-engineer",
    title: "Next.js & Creative Frontend Engineer",
    department: "Engineering & Design",
    location: "Bangalore / Hybrid",
    type: "Full-Time",
    experience: "1–3 years",
    summary:
      "Build fast, accessible Next.js, TypeScript, Tailwind, and Shopify experiences engineered for conversion and 90+ mobile Lighthouse scores.",
    responsibilities: [
      "Translate Figma prototypes into responsive, motion-crafted Next.js applications",
      "Implement technical SEO, structured JSON-LD, and headless CMS schemas",
      "Integrate booking funnels, WhatsApp triggers, and CRM forms cleanly",
    ],
    requirements: [
      "Strong TypeScript, React / Next.js App Router, and Tailwind CSS fluency",
      "Eye for typography, layout precision, and clean semantic HTML",
    ],
  },
];

