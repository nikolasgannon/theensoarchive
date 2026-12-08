# Repository instructions for `ensoarchive-info`

This repository builds `ensoarchive.info` (The ENSO Archive), an open-source severe weather relief directory and El Niño climate guide started by Nikolas Gannon in collaboration with National Geographic Young Explorer Erfan Firouzi.

## Operating rules

- **Astro only** This site must stay cleanly on Astro (currently Astro 7 with `@astrojs/react`, `@astrojs/vercel`, `@astrojs/sitemap`, and `@tailwindcss/vite`). Do not wrap it in Express or standalone Vite.
- **Data provenance** Store verified external JSON snapshots in `src/data/sources/` and keep server-only live feed fallbacks (`gdacs_alerts.json`, `nasa_eonet_live.json`, `reliefweb_disasters.json`) out of the client JS bundle. Keep the client baseline lean via `src/data/baselineIndex.json`. Every added relief URL and phone number must be live-verified against official or recognised humanitarian sources.
- **Typography and copy** Use clear Australian English. Never use Plus Jakarta Sans, Inter, em dashes, middots, microheadings, eyebrows, or metadata-style headings. Keep `Nunito` for friendly rounded headings and `Lexend` for accessible, sturdy body copy.
- **Visual design** Follow a warm, bright Google Material Design 3 tonal style with rounded surfaces, expressive two-tone category icons, and calm approachable colours. Avoid dark heavy alert banners, Shadcn SaaS split sidebars, and hairline divider lines. Separate groups with tonal surface colour shifts and spacing instead of borders.
- **Performance** Keep initial page load and scroll containers fast (self-hosted fonts, `.fast-scroll`, `.scroll-item`, `.scroll-row`, targeted transitions only).
- **Analytics and privacy** `src/components/Analytics.astro` reads `PUBLIC_*` env vars and must only fire in production builds on `ensoarchive.info` or its subdomains. Never hardcode secrets or fire trackers on localhost or preview deploys.
- **Verification before PR** Always run `npm run check`, `npm test`, and `npm run build` before opening a Pull Request. Fork and open a PR for maintainer review rather than pushing directly to `main`.
