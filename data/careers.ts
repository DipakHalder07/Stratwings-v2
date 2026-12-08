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

// TODO: Verify active open roles and locations with Stratwings HR before launch.
export const OPEN_ROLES: CareerRole[] = [
  {
    slug: "reels-director-video-editor",
    title: "Reels Director & Short-Form Video Editor",
    department: "Creative & Reels",
    location: "Siliguri",
    type: "Full-Time",
    experience: "1–3 years",
    summary:
      "Own on-location shoots and fast-turnaround vertical edits for luxury hotels, bridal houses, cafes, and nightlife accounts.",
    responsibilities: [
      "Script hooks, direct on-site shoots, and edit 15–20 vertical Reels monthly",
      "Collaborate with strategists on watch-time retention and sound design",
      "Deliver polished 48-hour event turnaround cuts when campaigns spike",
    ],
    requirements: [
      "Strong portfolio of Instagram Reels / Shorts with real pacing and taste",
      "Proficiency in Premiere Pro / DaVinci Resolve / CapCut Pro & basic lighting",
      "Comfortable travelling to shoots across Siliguri, Darjeeling & Kolkata",
    ],
  },
  {
    slug: "performance-marketing-specialist",
    title: "Performance Marketing Specialist (Meta & Google Ads)",
    department: "Performance & SEO",
    location: "Bangalore / Hybrid",
    type: "Full-Time",
    experience: "2–4 years",
    summary:
      "Plan, launch, and scale ROAS-focused Meta and Google Search campaigns with clean GA4 and CAPI attribution.",
    responsibilities: [
      "Manage monthly media budgets across hospitality, retail, and D2C funnels",
      "Run structured creative testing sprints alongside our design & video team",
      "Build clear weekly CPL, ROAS, and pipeline reports for founders",
    ],
    requirements: [
      "Hands-on track record scaling Meta Ads, Click-to-WhatsApp, and Google Search",
      "Fluency in Google Tag Manager, GA4 events, and Meta Conversions API",
      "Sharp analytical mindset, comfortable cutting weak ads quickly",
    ],
  },
  {
    slug: "brand-social-designer",
    title: "Visual & Brand Designer",
    department: "Creative & Reels",
    location: "Siliguri / Hybrid",
    type: "Full-Time",
    experience: "1–3 years",
    summary:
      "Design bold brand identities, editorial Instagram carousels, menus, packaging, and campaign key visuals.",
    responsibilities: [
      "Craft logo systems, typography pairings, and brand books",
      "Design high-save Instagram carousels and Meta ad static variations",
      "Collaborate directly with web engineers on UI direction",
    ],
    requirements: [
      "Portfolio demonstrating clean typography, strong grid sense, and original ideas",
      "Proficiency in Figma, Illustrator, and Photoshop",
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
      "Build fast, accessible Next.js, TypeScript, Tailwind, and Shopify experiences that hit 90+ mobile Lighthouse scores.",
    responsibilities: [
      "Translate Figma prototypes into responsive, animation-rich Next.js apps",
      "Implement technical SEO, structured JSON-LD, and headless CMS schemas",
      "Integrate forms, booking widgets, WhatsApp triggers, and analytics cleanly",
    ],
    requirements: [
      "Strong TypeScript, React / Next.js App Router, and Tailwind CSS fluency",
      "Eye for micro-interactions (Framer Motion / GSAP) and clean semantic HTML",
    ],
  },
];

