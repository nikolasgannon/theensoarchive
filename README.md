<div align="center">

# The ENSO Archive

**Free, open-source local relief directory and climate guide built in response to the 2026–27 El Niño, one of the strongest events on record.**

[![Live Site](https://img.shields.io/badge/Live%20Site-ensoarchive.info-1565D8?style=for-the-badge)](https://ensoarchive.info)
[![License: MIT](https://img.shields.io/badge/License-MIT-137333?style=for-the-badge)](./LICENSE)
[![Astro 7](https://img.shields.io/badge/Astro-7-FF5D01?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build)
[![Contributions Welcome](https://img.shields.io/badge/PRs%20%26%20Issues-Welcome-174EA6?style=for-the-badge)](./CONTRIBUTING.md)

[Live Website](https://ensoarchive.info) | [Suggest a Local Service](https://github.com/nikolasgannon/theensoarchive/issues/new?template=add-local-service.yml) | [Request a Feature](https://github.com/nikolasgannon/theensoarchive/issues/new?template=feature-request.yml) | [Contributing Guide](./CONTRIBUTING.md)

<br />

<img src="./docs/assets/preview-relief.png" alt="The ENSO Archive showing Guayaquil, Ecuador Housing and Evacuation short-term and longer-term actions, filters, and local municipal relief" width="900" />

</div>

## Why this exists

The ENSO Archive was built in response to the 2026–27 El Niño, one of the strongest events on record. Our goal is to gather as many free, verified local resources as possible in one place for floods, drought, heatwaves, storms, shelters, and everyday support.

Started by [Nikolas Gannon](https://www.nikgannonphotography.com/) in collaboration with National Geographic Young Explorer [Erfan Firouzi](https://thewildlifefocus.com/), this project grew out of months of discussing the real-world impacts of El Niño while planning a film project together.

Floods, landslides, prolonged drought, bushfires, heatwaves, and power or food disruptions hit different communities in completely different ways at the exact same time. People need fast access to verified local support without ads, accounts, paywalls, or broken directories.

## What it does

- **Local-first relief routing across 9 categories** Ranks support in order from `Local` municipal councils and hubs to `Regional`, `National`, and `International` humanitarian agencies across Food & Water, Housing & Evacuation, Money Help, Support & Counselling, Domestic & Family Violence Help, Everyday Needs, Health & Wellbeing, Advice & Advocacy, and Work, Learning & Volunteering.
- **Everyday life alongside emergency agencies** Extreme weather and everyday pressure fold straight into each other, so women's and domestic violence shelters, homelessness services, and local food relief sit alongside emergency weather agencies, with one-tap accessibility filters (`Wheelchair accessible`, `Free`, `No referral`, `Confidential`, `Multilingual`, `Phone or online`) and a Quick Exit button on domestic violence help.
- **Global El Niño hotspot coverage plus 180+ countries** Ships with verified municipal, regional, and national services across 20 high-impact El Niño countries (starting with Ecuador, Peru, Colombia, Bolivia, Brazil, Chile, Philippines, Indonesia, Viet Nam, Pakistan, Bangladesh, India, Fiji, Papua New Guinea, Kenya, Ethiopia, Somalia, Mozambique, Zambia, Zimbabwe, Malawi, and South Africa), backed by a global baseline of National Red Cross and Red Crescent societies, meteorological agencies, and official emergency numbers.
- **Short-term and longer-term actions** Every category displays plain-language `Right now` and `Over the next weeks and months` steps alongside timeframe filter pills (`All support`, `Right now`, `Longer-term recovery`) and tap-to-call phone buttons.
- **Real local ENSO nuance** Highlights within-country contrasts (such as Ecuador facing coastal flooding and landslides at the exact same time Andean highlands suffer drought and hydroelectric power cuts) and dry-ground flash flooding across drought-hit regions and cities including Australia.
- **Optional, never built-in AI helper prompts** Zero AI runs inside the interface. The directory works completely on its own, and visitors can opt in to copyable safety-first prompts in 50 languages (including full right-to-left script support) that bundle complete service details and local emergency numbers for planning safe travel, organising contacts, and mapping next steps in their own AI tool.
- **Private by default** No accounts, no logins, and no commercial listings. Location, language, AI prompt choice, and My List bookmarks stay strictly in the visitor's browser.

## Verified data sources

Every service, alert, and climate reading comes strictly from official public-interest institutions.

| Source | Purpose | Update path |
| --- | --- | --- |
| NOAA Climate Prediction Center | Official Oceanic Niño Index (ONI) phase and reading | `src/data/sources/noaa_oni.json` |
| GDACS (UN / European Commission) | Live global flood, cyclone, fire, and drought alerts | `/api/live-alerts.json` (1h cache) + bundled snapshot |
| NASA EONET v3 | Live Earth observation natural hazard events | `/api/live-alerts.json` (1h cache) + bundled snapshot |
| UN OCHA ReliefWeb | Verified humanitarian disaster reports and updates | `/api/live-alerts.json` + `/api/updates` |
| IFRC & National Red Cross / Red Crescent | National society directories across 180+ countries | `src/data/baselineIndex.json` |
| Municipal & national government portals | Live-verified council, civil defence, health, and social relief | `src/data/hotspotServices.ts`, `src/data/services.ts` |

## Quick start

Requires **Node.js `>=22.23.4`** (Node 24 or 26 recommended).

```bash
git clone https://github.com/nikolasgannon/theensoarchive.git
cd theensoarchive
npm install
npm run dev
```

Open `http://localhost:4321` in your browser.

### Useful commands

```bash
npm run dev              # Start local Astro dev server
npm run check            # Run astro check and TypeScript compiler check
npm test                 # Run unit tests across src/utils/*.test.ts
npm run build            # Run full Astro + Vercel production build
npm run refresh-sources  # Re-fetch and live-verify official source snapshots
```

## Project structure

```text
.
├── .github/                  # Issue forms, PR template, CODEOWNERS, and CI workflow
├── docs/assets/              # Repository documentation visuals
├── public/                   # Static icons and robots.txt
├── scripts/                  # Source refresh and verification script
└── src/
    ├── components/           # React 19 UI islands and Astro Analytics component
    ├── data/                 # Verified categories, countries, hotspot services, ENSO guides
    │   └── sources/          # Canonical external JSON snapshots
    ├── layouts/              # Astro BaseLayout shell, SEO metadata, self-hosted fonts
    ├── pages/                # Main page and serverless /api/updates & /api/live-alerts.json
    ├── styles/               # Tailwind CSS 4 theme tokens and fast-scroll utilities
    └── utils/                # Routing, travel estimates, RTL, RSS parsing, AI prompt share helpers, tests
```

## Contributing

Contributions are genuinely welcome, whether you are a local resident sharing a verified community helpline or a developer proposing a new feature.

- **No coding needed** Use our [Suggest or Update a Local Service](https://github.com/nikolasgannon/theensoarchive/issues/new?template=add-local-service.yml), [Feature Request](https://github.com/nikolasgannon/theensoarchive/issues/new?template=feature-request.yml), or [Bug / Broken Link Report](https://github.com/nikolasgannon/theensoarchive/issues/new?template=bug-report.yml) forms.
- **Code and data PRs** Fork this repository, create a branch in your fork, run `npm run check`, `npm test`, and `npm run build`, and open a Pull Request for maintainer review. Direct pushes to `main` are disabled so nothing impacts the live site without review.

Read [CONTRIBUTING.md](./CONTRIBUTING.md) for the full guide.

## License

Released under the [MIT License](./LICENSE).
