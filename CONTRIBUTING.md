# Contributing to The ENSO Archive

Thanks for helping keep The ENSO Archive accurate, local, and easy for anyone in the world to use. Every change is reviewed before it goes live on [ensoarchive.info](https://www.ensoarchive.info/).

## No coding needed

Use our short forms on GitHub to suggest updates or flag issues

- [Suggest a local service](https://github.com/nikolasgannon/theensoarchive/issues/new?template=add-local-service.yml)
- [Report a broken link or bug](https://github.com/nikolasgannon/theensoarchive/issues/new?template=bug-report.yml)
- [Share an idea](https://github.com/nikolasgannon/theensoarchive/issues/new?template=feature-request.yml)

## Improve a translation

- All 50 UI languages live in simple JSON files under `src/i18n/locales/` (for example `es.json`, `ar.json`, `id.json`, `vi.json`).
- Keep translations plain, warm, and natural in everyday speech rather than stiff or literal.
- Never alter emergency phone numbers or brand names, which are marked `translate="no"` in the UI.
- These flat JSON files are structured for [Hosted Weblate](https://weblate.org/), so native speakers can suggest fixes in a browser without touching code.

## Making code or service changes

1. Fork this repository and create a new branch off `main`.
2. Add local services under `src/data/services/` with a live-checked `https://` URL (no duplicate URLs across files).
3. Run `npm run check`, `npm test`, `npm run build`, and `npx tsx scripts/verify-services.mjs` (requires Node.js `>=22.23.4`).
4. Open a Pull Request targeting `main` for review.

## Simple standards

- **Real, verified services only** Only submit official council, state, national, Red Cross or Red Crescent, or recognised community crisis services. Open every link and check phone numbers before submitting.
- **Plain everyday language** Keep headings, descriptions, and steps clear, calm, and free of jargon.
- **No ads or tracking** Never add commercial links, paywalls, or extra tracking scripts.
- **Be kind and respectful** Keep discussions welcoming and focused on helping people through severe weather.
