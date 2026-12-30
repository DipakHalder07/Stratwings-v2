<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Stratwings Website — AI Engineering & Design Rules

This repository powers the official website for **Stratwings** (`stratwings-website`), built with **Next.js 16.5.0 (App Router + Turbopack + `cacheComponents: true`)**, **React 19**, **TypeScript (strict)**, **Tailwind CSS v4**, and **GSAP + ScrollTrigger** (`src/lib/gsap.ts`).

---

## 1. Strict Visual & Interaction Rules (MUST FOLLOW)

### No Hover Transitions, Scale, or Movement
- **NEVER add hover transitions, scaling, zooming, lifting, or shifting effects on any element.**
- Forbidden patterns on `:hover`, `hover:`, or `group-hover:`:
  - `hover:scale-*`, `group-hover:scale-*`, `active:scale-*`
  - `hover:-translate-*`, `hover:translate-*`, `group-hover:translate-*`
  - `group-hover:w-*` (width-expanding arrows or bars on hover)
  - `transition-transform`, `transition-all`, `transition-colors`, `transition-opacity`, `duration-*` paired with `hover:` / `group-hover:` states
  - Sliding hover background fills (`translate-y-full ... group-hover:translate-y-0`) or hover drop-shadow swells (`hover:shadow-*`)
- Static instant color/border/opacity styling is acceptable on controls/links where needed for affordance, **with zero movement, zero scale, and zero transition animation on hover**.
- **Scoped Exception (Portfolio `.feed-card` bento cards only)**: Inside `src/components/work/CuetoneFeedCard.tsx` and `src/components/work/cuetone-feed.css`, Cuetone-style staggered slide-and-fade overlay reveals (`opacity`, `translate`, and `Like`/`Share` button feedback) are permitted when gated inside `@media (hover: hover)` and disabled under `@media (prefers-reduced-motion: reduce)`.
- **Scoped Exception (`poulo.site` pill buttons)**: Inside `src/components/ui/button.tsx` and `.poulo-btn-*` rules in `src/app/globals.css`, `poulo.site`-matched pill button hover interactions (expanding left dot-chevron capsule on primary pills, metallic rim sheen sweep on chrome pills, and rising liquid wave fill on outline pills) are permitted when gated inside `@media (hover: hover) and (prefers-reduced-motion: no-preference)` and disabled under `@media (prefers-reduced-motion: reduce)`.
- State transitions driven by **scroll** or **click toggles** (such as sticky header show/hide, mobile accordion open/close, lightbox/modal mount) are permitted when gated behind `prefers-reduced-motion: no-preference`.

### No Preheading / Eyebrow Text Anywhere
- **NEVER render preheading, eyebrow, or kicker text above any heading, section title, hero headline, or card title.**
- Do not add `.type-eyebrow` lines, `• SHORT-FORM PRODUCTION` labels, bullet kickers, or small uppercase lead-in lines above `<h1>`, `<h2>`, `<h3>`, or manifestos.
- `SectionHeading`, `EditorialPageHero`, and `CtaBand` must render clean titles (and optional descriptions/CTAs) without preheading text.

### Clean Photography & Zero Sample Badges Over Media
- **NEVER overlay category pills, sample badges (`Sample Metrics`, `Sample Data`), `TODO:` notes, or case number/location stamps (`Case 01 · City`) on top of case study images, team portraits, monthly spotlight photos, or gallery thumbnails.** Keep photography edge-to-edge and unobstructed; render metadata cleanly below or beside the visual frame.
- **NEVER expose developer `Sample ...` or `TODO:` yellow badges anywhere in the UI.**

### iPhone / Reels Mockups (`PhoneMockup` & `VideoPlayer`)
- `PhoneMockup` ([`src/components/shared/PhoneMockup.tsx`](src/components/shared/PhoneMockup.tsx)) renders a realistic titanium iPhone frame (outer metallic chassis, left Action + Volume Up/Down buttons, right Power button, `aspect-[9/18.2]` OLED screen without a camera/Dynamic Island cutout, bottom iOS Home Indicator).
- **NEVER render views counts, client name pills, titles, descriptions/captions, or external links inside or directly below Home/Case-study Reels/Stories phone mockups.**
- Inside `PhoneMockup`, use `VideoPlayer` with `cleanPhoneFrame`: poster + minimal frosted center Play trigger when idle, clean full-bleed `<video autoPlay loop playsInline>` with zero bottom browser `<video controls>` chrome when playing, and Close (`X`) + Mute controls stacked vertically centered on the right edge (`top-1/2 -translate-y-1/2 right-3`). Only one video may play unmuted at a time (`claimVideoAudio`).

---

## 2. Design System & Typography

- **Palette tokens** live in [`src/app/globals.css`](src/app/globals.css):
  - Light canvas: `--canvas` (`#F8F7F4`), `--surface` (`#FFFFFF`), `--subtle` (`#EFECE6`), `--ink-primary` (`#0E0E11`), `--ink-secondary` (`#3F3F46`), `--ink-muted` (`#6B6B76`)
  - Dark bands: `--dark-surface` (`#0E0E11`), `--dark-elevated` (`#16161B`), `--on-dark` (`#FFFFFF`), `--on-dark-muted` (`#A1A1AA`)
  - Accent: `--accent` (`#FF4D1C`), `--accent-ink` (`#C9330A`)
- **Typography** ([`src/app/layout.tsx`](src/app/layout.tsx) + [`src/app/globals.css`](src/app/globals.css)):
  - Unified display & body geometric font: `Sora` (`--font-sora`)
  - Fluid scales calibrated to `schbang.com`: `.type-hero` (`54.08px` @ desktop), `.type-display-1` (`52.7px`), `.type-display-2` (`46.56px`), `.type-display-3` (`24.64px`), `.type-lead` (`18.72px`), `.type-outline-marquee`
  - **Do NOT rename or conflict `.type-*` classes with Tailwind utilities** (`tailwind-merge` safe).

---

## 3. Architecture & File Layout

```text
data/                     # Structured JSON/TS content (home, clients, services, journal, FAQ, careers, monthly spotlight)
src/
├── app/                  # App Router pages & /api/* routes (Next.js 16 Cache Components enabled)
├── components/
│   ├── home/             # Homepage sections (HeroSection, ShowreelBand, BrandStatementSection, CaseStudySliderSection, ReelsShowcaseSection, ServicesSection, IndustriesSection, TestimonialsSection, ClientLogosSection, JournalPreviewSection, PartnersSection, MonthlySpotlightSection)
│   ├── layout/           # SiteHeader, MegaMenu, MobileMenu, AnnouncementBar, SiteFooter, CustomCursor
│   ├── shared/           # SectionHeading, EditorialPageHero, CtaBand, PhoneMockup, VideoPlayer, BrandLogo, InstagramLogoIcon, Lightbox, Marquee, Counter
│   ├── work/             # PortfolioExplorer, ClientMediaShowcase, ClientResultsSection, ClientGallerySection
│   ├── forms/            # AuditForm, ContactForm
│   ├── careers/          # CareersClientSection
│   ├── journal/          # JournalExplorer, ShareButtons
│   └── ui/               # Button, ElongatedArrow
└── lib/                  # gsap.ts, email/resend.ts, utils.ts, structured-data.ts
```

---

## 4. Coding, Motion & Next.js 16 Conventions

- **Next.js 16 (`cacheComponents: true`)**:
  - Read `node_modules/next/dist/docs/` before changing Next.js config, caching, metadata, or Route Handler patterns.
  - Keep `<!-- BEGIN:nextjs-agent-rules -->` and `<!-- BEGIN:nextjs-agent-upgrade -->` untouched.
- **GSAP Motion (`src/lib/gsap.ts`)**:
  - Wrap all GSAP entrance and ScrollTrigger choreography inside `gsap.matchMedia()` for `(prefers-reduced-motion: no-preference)` and clean up via `ctx.revert()` in `useEffect`.
  - Use `clearProps: "transform"` on one-shot reveal tweens so layout stays crisp.
- **React 19 & TypeScript**:
  - Strict TypeScript (`no any`).
  - Avoid synchronous `setState` inside `useEffect` (React 19 ESLint rules).
  - Use `next/image` with explicit `sizes` or `fill`; set `loading="eager"` on poster/above-the-fold frames inside horizontal carousels.
- **Verification before finishing any change**:
  - Run `npm run check` (`typecheck` + cached `lint`) on every code change; for fast iteration while editing only 1–2 files, `npm run typecheck` + `npx eslint <changed-files>` is sufficient.
  - Run `npm run build` only when changing routes, `next.config.*`, `"use cache"` / Server Component boundaries, API routes, shared layout/metadata, or before final handoff/deployment (avoid rebuilding all 59 static pages on small UI/CSS/copy tweaks).
  - When changing UI or layout, inspect against the already-running `http://localhost:3000` dev server (if active, avoiding extra `next build` + `next start` boot) in headless Chromium via `playwright-core` (wait for `load` + `document.fonts.ready`, never `networkidle` on `/` because `ShowreelBand` streams a 28MB MP4 loop). Check `1440px` and `390px` (and `768px` when responsive breakpoints/grids change) using DOM assertions first, capturing screenshots only for sections needing visual inspection.
