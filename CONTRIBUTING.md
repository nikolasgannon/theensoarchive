# Contributing to The ENSO Archive

Thank you for helping make The ENSO Archive more accurate, local, and useful for people facing severe weather.

Everything on this repository is open for suggestions and Pull Requests, and **every change is reviewed before it ever reaches the live website (`ensoarchive.info`)**.

## How contributions work safely

Direct pushes to `main` are disabled. To propose code or data changes:

1. **Fork** this repository to your own GitHub account.
2. **Create a feature branch** in your fork (for example, `add-peru-local-services` or `improve-arabic-rtl`).
3. **Make and test your changes locally** using the checks below.
4. **Open a Pull Request** targeting `main` in this repository.
5. Automated CI checks (`npm run check`, `npm test`, and `npm run build`) run on your PR, and the project maintainer reviews and merges approved changes.

If you do not write code, you do not need to fork anything. Open an issue directly using our templates:

- [Add or Update a Local Relief Service](https://github.com/nikolasgannon/ensoarchive-info/issues/new?template=add-local-service.yml)
- [Suggest a Feature or Improvement](https://github.com/nikolasgannon/ensoarchive-info/issues/new?template=feature-request.yml)
- [Report a Bug or Broken Link](https://github.com/nikolasgannon/ensoarchive-info/issues/new?template=bug-report.yml)

## Rules for adding or updating relief services

Because real people rely on these links during floods, drought, fires, and storms:

1. **Official or recognised sources only** Only submit official municipal/council websites, state or national emergency agencies, public health or social ministries, meteorological agencies, National Red Cross or Red Crescent societies, UN agencies, or established non-profit crisis helplines. Never add commercial directories, lead-gen sites, or unverified blogs.
2. **Live-verify every URL** Open the HTTPS link yourself and confirm it loads cleanly before submitting. Never guess a URL.
3. **Verify phone numbers** Confirm emergency and helpline numbers from the official agency website.
4. **Classify timeframe accurately** Set `actionHorizon` to `'immediate'`, `'recovery'`, or `'both'` so the `Right now` and `Longer-term recovery` filters stay accurate.
5. **Respect local geography** Keep city and regional scoping truthful (use `jurisdiction: 'local'` with `cities` for municipal services, `'state'` for regional/provincial agencies, `'national'` for country-wide agencies).

## Design and technical standards

- **Stack** Astro 7 (`output: 'static'` with `@astrojs/vercel`), React 19 islands, Tailwind CSS 4, TypeScript.
- **Visual language** Warm, approachable Google Material Design 3 tonal surfaces, rounded cards, high WCAG contrast, and generous spacing. Avoid harsh grey divider lines, dark alert banners, and cluttered SaaS sidebars.
- **Typography and copy** Self-hosted `Nunito` headings and `Lexend` body text. Clear, calm, everyday Australian English without jargon or filler.
- **Privacy** No user accounts, no tracking scripts outside production, and no external data collection.

## Local development checks

Requires Node.js `>=22.23.4`.

```bash
npm install
npm run check
npm test
npm run build
```

All three commands must pass with 0 errors and 0 warnings before opening a Pull Request.
