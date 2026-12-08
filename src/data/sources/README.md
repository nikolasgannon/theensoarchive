# Verified Data Sources

All external datasets used by `ensoarchive.info` live in this directory so source provenance stays explicit and reproducible.

## Static and monthly snapshots

- `global_baseline_enriched.json`
  224 populated countries, territories, and regional hubs built from IFRC GO National Societies, EmergencyNumbersAPI (184 countries), and `mledoze/countries` metadata (regions, subregions, capitals, and native country names). All broken or insecure URLs are routed to `https://www.ifrc.org/national-societies-directory`.
- `national_disaster_agencies.json`
  Verified live HTTPS governmental meteorological services and offices of emergency management pulled from Wikidata (`Q28060193`, `Q1266087`, `Q7079212`) and live-checked before saving.
- `noaa_oni.json`
  Official NOAA Climate Prediction Center Oceanic Nino Index (`oni.ascii.txt`), containing the latest reading, 24 recent seasonal windows, and full history count.

## Live hourly feed fallbacks (server-only)

These three files are imported only by `src/pages/api/live-alerts.json.ts` (never bundled into client JavaScript) as automatic safety fallbacks if a live upstream feed times out.

- `gdacs_alerts.json`
  UN and European Commission GDACS active Flood, Tropical Cyclone, Drought, and Wildfire RSS snapshot.
- `nasa_eonet_live.json`
  NASA Earth Observatory Natural Event Tracker v3 open weather events snapshot.
- `reliefweb_disasters.json`
  UN OCHA ReliefWeb ongoing weather and climate disasters RSS snapshot.

## Refreshing snapshots

Run `npm run refresh-sources` from the repository root to re-fetch and live-verify all six datasets.
