# The ENSO Archive

A free, open-source local help directory and El Niño guide built in response to the 2026–27 El Niño, live at [ensoarchive.info](https://www.ensoarchive.info/).

Started by [Nikolas Gannon](https://nikolasgannon.com.au) in collaboration with National Geographic Young Explorer [Erfan Firouzi](https://thewildlifefocus.com/).

## What is on the site

- **Local help first** across 9 urgent and everyday categories, matching towns, villages, suburbs, and nearby regional hubs ahead of state, national, and international agencies.
- **Everyday life alongside weather emergencies** putting women's and domestic violence shelters, homelessness services, and local food relief next to flood, fire, and storm support, with one-tap accessibility filters and a Quick Exit button.
- **All 50 languages supported** with static, human-readable UI translations in `src/i18n/locales/`, `translate="no"` protection on emergency numbers, and a one-tap browser translate banner for full service descriptions.
- **Private by default with zero built-in AI** keeping your location, language, and saved list in your browser, with optional copyable prompts if you choose to use your own AI tool.

## Project structure (Astro 7)

```text
src/
├── components/     UI views (Header, ReliefColumn, WeatherView, EnsoGuideView, AboutView)
├── data/
│   ├── services/   Verified local, state, national, and international listings by region
│   └── sources/    Live-refreshed GDACS, NASA EONET, ReliefWeb, NOAA, and RSS snapshots
├── i18n/           Zero-bloat static JSON translations for all 50 languages
├── layouts/        Base HTML shell, metadata, and JSON-LD schema
├── pages/          Astro routes and API endpoints (/api/forecast, /api/updates)
└── utils/          Routing, town/village matching, locale helpers, and unit tests
```

## Run it locally

Requires Node.js `>=22.23.4`.

```bash
git clone https://github.com/nikolasgannon/theensoarchive.git
cd theensoarchive
npm install
npm run dev
```

Checks before opening a Pull Request

```bash
npm run check
npm test
npm run build
npx tsx scripts/verify-services.mjs
```

## Help out (no coding needed)

- [Suggest a local service](https://github.com/nikolasgannon/theensoarchive/issues/new?template=add-local-service.yml)
- [Report a broken link or bug](https://github.com/nikolasgannon/theensoarchive/issues/new?template=bug-report.yml)
- [Share an idea](https://github.com/nikolasgannon/theensoarchive/issues/new?template=feature-request.yml)
- **Improve a translation** Edit any file in `src/i18n/locales/` directly on GitHub or open an issue if phrasing in your language feels unnatural. Each file is standard flat JSON, ready for [Hosted Weblate](https://weblate.org/) (free for MIT open-source repos).
- Read [CONTRIBUTING.md](./CONTRIBUTING.md)

## Licence

MIT License, see [LICENSE](./LICENSE).
