# The ENSO Archive (`ensoarchive.info`)

Global severe weather relief directory, official emergency contacts, and practical ENSO climate guidance built in Astro 7 with React 19 islands, Tailwind CSS 4, and Vercel serverless API routes.

## Architecture

- **Framework** Astro 7 (`output: 'static'` with `@astrojs/vercel` adapter so pages serve statically from the edge while API routes run serverless on demand)
- **Interactive island** `src/pages/index.astro` mounts `src/components/EnsoWorkspace.tsx` (`client:load`) inside `src/layouts/BaseLayout.astro`
- **Typography** Self-hosted variable fonts via `@fontsource-variable/nunito` (friendly rounded headings) and `@fontsource-variable/lexend` (accessible body and UI), with native system multilingual fallbacks and dynamic `lang` and `dir` RTL support
- **Design system** Warm, approachable Google Material Design 3 tonal surfaces, rounded tiles, expressive two-tone icons, and open full-width layout with zero divider lines or dark alert banners
- **Trackers** `src/components/Analytics.astro` supports optional GA4, Clarity, Umami, and Bing site verification via `PUBLIC_*` env vars, strictly gated to production builds served on `ensoarchive.info`
- **Live hourly API routes**
  - `src/pages/api/updates.ts` (`/api/updates`) merges vetted RSS feeds and live weather alerts with 1-hour edge caching (`s-maxage=3600`)
  - `src/pages/api/live-alerts.json.ts` (`/api/live-alerts.json`) pulls GDACS RSS, NASA EONET v3, and ReliefWeb Disasters RSS in parallel with automatic fallback to bundled snapshots in `src/data/sources/`

## Folder layout

- `src/layouts/BaseLayout.astro` Document shell, SEO metadata, self-hosted fonts, global styles, and analytics
- `src/pages/` Astro pages and serverless API routes
- `src/components/` Astro and React UI components
- `src/data/` Typed country, service, category, language, and ENSO guide data modules
- `src/data/sources/` Canonical external JSON snapshots (see `src/data/sources/README.md`)
- `src/styles/global.css` Tailwind CSS 4 theme tokens and fast-scroll utilities
- `src/utils/` Pure utility modules and `node:test` unit test suites
- `scripts/refresh-sources.py` Local script to re-fetch and live-verify all external data snapshots

## Commands

```bash
npm run dev              # Local Astro dev server on http://localhost:4321
npm run check            # astro check + TypeScript check
npm test                 # Unit tests across src/utils/*.test.ts
npm run build            # Production Astro + Vercel build
npm run refresh-sources  # Re-fetch and live-verify src/data/sources/*.json
```
