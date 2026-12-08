# The ENSO Archive (`ensoarchive.info`)

Global severe weather relief directory and El Nino–Southern Oscillation (ENSO) resource hub built for the Gannon X Firouzi collaboration.

- GitHub board (Project #35) https://github.com/users/nikolasgannon/projects/35
- Collaboration board (Project #28) https://github.com/users/nikolasgannon/projects/28

## Structure

```text
ensoarchive-info/
├── index.html          Entry HTML shell and favicons
├── public/             Static favicon assets
├── server/
│   └── index.ts        Express server + /api/updates vetted RSS feed endpoint
├── src/
│   ├── App.tsx         Main app layout and navigation state
│   ├── main.tsx        Entry point + analytics bootstrap
│   ├── index.css       Tailwind CSS v4 entry and typography tokens
│   ├── types.ts        Shared TypeScript types
│   ├── components/     UI components, drawers, and setup modal
│   ├── data/           Countries, languages, categories, ENSO guide, and relief services
│   └── utils/          Routing, locale, RSS parser, storage, travel, analytics, and tests
├── AGENTS.md           AI agent instructions and project rules
└── .env.example        Runtime and analytics tracker configuration template
```

## Commands

```bash
npm install      # Install dependencies
npm run dev      # Start local dev server (Express + Vite middleware on port 3000)
npm run check    # TypeScript type-check (tsc --noEmit)
npm test         # Run unit tests (src/utils/*.test.ts)
npm run build    # Build production frontend bundle to dist/
npm start        # Run production server from dist/
```

## Analytics trackers

Copy `.env.example` to `.env` (or configure your hosting environment variables) and add any tracking IDs you want active on the live `ensoarchive.info` domain (`VITE_GA4_ID`, `VITE_CLARITY_ID`, `VITE_UMAMI_URL`, `VITE_UMAMI_WEBSITE_ID`, `VITE_BING_SITE_AUTH`). Trackers are automatically disabled on `localhost` and preview deployments.
