# Repository rules for `theensoarchive`

This repository builds [ensoarchive.info](https://www.ensoarchive.info/).

- **Astro 7 only** Keep the site on Astro 7 with `@astrojs/react`, `@astrojs/vercel`, `@astrojs/sitemap`, and `@tailwindcss/vite`. Do not wrap it in Express or standalone Vite.
- **Verified sources only** Keep external data snapshots in `src/data/sources/` and keep server-only live feed fallbacks (`gdacs_alerts.json`, `nasa_eonet_live.json`, `reliefweb_disasters.json`) out of the client bundle. Open and verify every official link and phone number you add.
- **Plain Australian English and typography** Write in clear, calm everyday Australian English with no em dashes, semicolons, or colons in prose. Use `Nunito` for headings and `Lexend` for body text.
- **Visual design** Use bright Google Material Design 3 tonal surfaces, rounded cards, and generous spacing without hairline divider lines or dark heavy banners.
- **Privacy** `src/components/Analytics.astro` reads `PUBLIC_*` env vars and only fires in production on `ensoarchive.info`. Never hardcode secrets or fire trackers locally.
- **Checks before a PR** Always run `npm run check`, `npm test`, and `npm run build` before opening a Pull Request.
