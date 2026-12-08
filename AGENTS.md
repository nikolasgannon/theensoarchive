# Rules for AI tools working on ensoarchive.info

Read `/Users/admin/.agents/AGENTS.md` first.

## Project ownership and tracking

- Repo https://github.com/nikolasgannon/ensoarchive-info
- Website board (Project #35) https://github.com/users/nikolasgannon/projects/35
- Master issue `#1` (`ensoarchive.info master plan`)
- Collaboration work board (separate repo) https://github.com/users/nikolasgannon/projects/28 (`business-ng-ef`)
- Shared Google Drive `Gannon X Firouzi` holds non-code project files (`Projects/ENSO`, `Operations`, `Research`, `Archive`). Never sync this repo or `node_modules` to Google Drive.

## Stack

Vite 8, React 19, Tailwind CSS 4, TypeScript, and a small Express server (`server/index.ts`) that proxies vetted RSS/Atom climate and humanitarian feeds on `/api/updates`.

Before finishing any code change, run all three and confirm zero errors

```bash
npm run check
npm test
npm run build
```

## File structure

- `index.html` HTML shell, fonts, favicons, and meta tags
- `public/` static favicons (`favicon.ico`, `favicon.svg`)
- `server/index.ts` Express server, Vite dev middleware, and `/api/updates` feed aggregator
- `src/App.tsx` main application layout and state
- `src/components/` UI views, drawers, modals, and icons
- `src/data/` verified directory datasets (`categories.ts`, `countries.ts`, `ensoGuide.ts`, `languages.ts`, `services.ts`)
- `src/utils/` routing, locale/RTL, RSS parsing, storage, travel helpers, analytics trackers, and unit tests (`*.test.ts`)

## Trackers

`src/utils/analytics.ts` loads GA4 (`VITE_GA4_ID`), Microsoft Clarity (`VITE_CLARITY_ID`), and Umami (`VITE_UMAMI_URL` + `VITE_UMAMI_WEBSITE_ID`) only in production builds running on `ensoarchive.info` (or its subdomains). Localhost and preview URLs never send analytics data. Set values in `.env` locally or in deployment environment variables, using `.env.example` as the template.

When live analytics IDs are enabled, review the privacy paragraph in `src/components/AboutView.tsx` so public privacy wording stays accurate.

## Writing and editorial rules

- Use Australian English throughout.
- No em dashes, semicolons, or colons in public prose.
- Every relief listing and feed source must stay limited to verified government agencies, statutory disaster authorities, meteorological bureaus, Red Cross and Red Crescent societies, and established humanitarian organisations.
- Do not redesign or restyle the UI unless explicitly asked in the current task.
