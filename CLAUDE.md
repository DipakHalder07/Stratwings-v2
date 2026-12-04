# CLAUDE.md

See [`AGENTS.md`](./AGENTS.md) for the complete Stratwings engineering, Next.js 16, design system, and animation rules. All rules in `AGENTS.md` apply equally here.

## Quick Rules Checklist

1. **Zero hover motion or hover transitions:** Never add `hover:scale-*`, `group-hover:scale-*`, `active:scale-*`, `hover:-translate-*`, `group-hover:translate-*`, `group-hover:w-*`, `hover:shadow-*`, or `transition-*` animations on hover states. Nothing should move, zoom, or slide on hover.
2. **Zero preheading / eyebrow text:** Never place small uppercase kickers, `.type-eyebrow` tags, or bullet labels above `<h1>`, `<h2>`, `<h3>`, or card headings anywhere in the app.
3. **Clean photography & zero sample badges:** Never overlay `Sample Metrics`, `Sample Data`, `TODO:` notes, category pills, or `Case 01 · City` text stamps over case study, team, or gallery photographs.
4. **Clean iPhone Reels & Stories (`PhoneMockup`):** Keep full realistic titanium iPhone hardware (`aspect-[9/18.2]`, side buttons, Dynamic Island, bottom home bar) with zero views counts, client names, captions, or bottom browser `<video controls>` inside or below the phone frames.
5. **Commands:**
   - `npm run dev` — local dev server
   - `npm run typecheck && npm run lint && npm run build` — mandatory full validation
6. **Browser checks:** Use `waitUntil: "load"` + `document.fonts.ready` (never `networkidle` on `/`, as `ShowreelBand` streams an auto-playing MP4).

