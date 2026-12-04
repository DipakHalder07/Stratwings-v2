# Stratwings Website (Next.js App Router)

Modern, editorial, results-oriented digital marketing agency website for **Stratwings** (Siliguri, West Bengal & Bangalore, India).

## Tech Stack
- **Framework:** Next.js 16 (App Router, Turbopack, Cache Components, React 19, strict TypeScript)
- **Styling & Primitives:** Tailwind CSS v4, Radix UI (`Dialog`, `Accordion`, `Slot`), `lucide-react`
- **Motion & Smooth Scroll:** GSAP + ScrollTrigger (synced with Lenis smooth scrolling) & Framer Motion, honoring `prefers-reduced-motion`
- **Forms, Validation & Email:** React Hook Form, Zod, Resend (`/api/contact`, `/api/audit`, `/api/careers`, `/api/newsletter`) with honeypot & sliding-window IP rate limiting
- **Content & Journal:** Typed local data under `/data/` + MDX articles under `/content/journal/` via `next-mdx-remote`, `gray-matter`, `reading-time`, `remark-gfm`, `rehype-slug`
- **SEO & Analytics:** Metadata API, canonical URLs, dynamic `opengraph-image.tsx` (root, `/work/[slug]`, `/journal/[slug]`), JSON-LD (`Organization`, dual `LocalBusiness`, `BreadcrumbList`, `Article`, `FAQPage`), `sitemap.ts`, `robots.ts`, env-gated GA4 & GTM

---

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Copy environment template
cp .env.example .env.local

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Useful Scripts
- `npm run dev` — Run Next.js dev server
- `npm run build` — Production build + static route generation
- `npm run start` — Serve production build
- `npm run typecheck` — Strict TypeScript check (`tsc --noEmit`)
- `npm run lint` — ESLint check
- `npm run format` — Prettier formatting with Tailwind class sorting

---

## Content Management & Pre-Launch Checklist

All placeholder metrics, sample team names, video URLs, and stock/placeholder visuals are flagged with `TODO` comments so you can verify everything before going live:

1. **Swap Brand Logo & Accent Colour:**
   - Replace the placeholder SVG wordmark inside `src/components/brand/StratwingsLogo.tsx`.
   - Update `--accent`, `--accent-hover`, and `--accent-ink` in `src/app/globals.css` if switching from Signal Orange (`#FF4D1C`).
2. **Add a New Client Showcase (Zero New Page Code Required):**
   - Add one typed entry to `data/clients.ts`. Next.js automatically generates `/work/[slug]`, its metadata, sitemap entry, and dynamic OG image.
3. **Publish a New Monthly Spotlight (`This Month at Stratwings`):**
   - Add `data/monthly/YYYY-MM.json` and prepend it in `src/lib/cms/monthly.ts`. This updates the Announcement Bar, Home spotlight, and `/culture` Employee of the Month archive simultaneously.
4. **Publish a New Journal Post or `Month in a Nutshell`:**
   - Drop a new `.mdx` file into `content/journal/`. Reading time, Table of Contents, related posts, sitemap, and OG cards generate automatically.
5. **Verify Team, Offices, Stats & Pricing:**
   - Confirm real entries in `data/team.ts`, `data/site.ts`, `data/stats.ts`, `data/pricing.ts`, and `data/careers.ts`.
6. **External Videos Only:**
   - Keep showreel, reels, and documentary URLs hosted on YouTube, Vimeo, Bunny, or Cloudinary in `data/home.ts` and `data/clients.ts`—never commit large MP4s to the repository.

### Migrating to Sanity CMS Later
All pages and components read data strictly through async repository functions in `src/lib/cms/` (`clients.ts`, `services.ts`, `monthly.ts`, `journal.ts`, `home.ts`). To move to Sanity later, replace only the function bodies in `src/lib/cms/` with GROQ queries—no UI components need changes.

---

## Deploying to Vercel

1. Push this repository to GitHub / GitLab / Bitbucket and import it into Vercel.
2. Add the following environment variables in **Vercel Project Settings → Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL=https://www.stratwings.com`
   - `RESEND_API_KEY=<your-resend-api-key>`
   - `RESEND_FROM_EMAIL=Stratwings Website <no-reply@stratwings.com>` *(verified Resend domain)*
   - `CONTACT_TO_EMAIL=contact@stratwings.com`
   - `CAREERS_TO_EMAIL=careers@stratwings.com`
   - `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX` *(optional)*
   - `NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX` *(optional)*
   - `NEXT_PUBLIC_BOOKING_URL=https://cal.com/stratwings/discovery-call` *(optional)*
3. Verify `npm run build` passes cleanly, connect your custom domain, and test `/api/contact`, `/api/audit`, `/api/careers`, `/sitemap.xml`, and `/robots.txt` on the preview deployment before promoting to production.
# Stratwings-v2
