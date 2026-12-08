# The ENSO Archive

A free, open-source local help directory and El Niño guide built in response to the 2026–27 El Niño, live at [ensoarchive.info](https://ensoarchive.info).

Started by [Nikolas Gannon](https://www.nikgannonphotography.com/) in collaboration with National Geographic Young Explorer [Erfan Firouzi](https://thewildlifefocus.com/).

## What is on the site

- **Local help first** across 9 everyday and crisis categories, ranking council and neighbourhood services ahead of state, national, and international agencies.
- **Everyday life alongside weather emergencies** putting women's and domestic violence shelters, homelessness services, and local food relief next to flood, fire, and storm support, with one-tap accessibility filters and a Quick Exit button on domestic violence help.
- **Local weather updates and plain-language El Niño guides** covering 249 countries and territories without ads, logins, or paywalls.
- **Private by default with zero built-in AI** keeping your location, language, and saved list in your browser, with optional copyable prompts if you choose to use your own AI tool.

## Where the info comes from

Every alert, climate reading, and support listing comes from official public agencies and recognised community or humanitarian organisations, including NOAA, GDACS, NASA EONET, UN OCHA ReliefWeb, National Red Cross and Red Crescent societies, and verified local councils and shelters.

## Run it locally

Requires Node.js `>=22.23.4`.

```bash
git clone https://github.com/nikolasgannon/theensoarchive.git
cd theensoarchive
npm install
npm run dev
```

Useful checks before opening a Pull Request

```bash
npm run check
npm test
npm run build
```

## Help out

- [Suggest a local service](https://github.com/nikolasgannon/theensoarchive/issues/new?template=add-local-service.yml)
- [Report a broken link or bug](https://github.com/nikolasgannon/theensoarchive/issues/new?template=bug-report.yml)
- [Share an idea](https://github.com/nikolasgannon/theensoarchive/issues/new?template=feature-request.yml)
- Read [CONTRIBUTING.md](./CONTRIBUTING.md)

## Licence

MIT License, see [LICENSE](./LICENSE).
