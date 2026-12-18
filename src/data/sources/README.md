# Data sources

All external data snapshots used by [ensoarchive.info](https://www.ensoarchive.info/) live here.

## Static snapshots

- `global_baseline_enriched.json` covers 224 populated countries and territories with Red Cross and Red Crescent links, emergency numbers, capitals, and native country names.
- `national_disaster_agencies.json` holds live-checked official weather and emergency agency links.
- `noaa_oni.json` holds the NOAA Climate Prediction Center Oceanic Niño Index readings.

## Server-only live feed backups

These three files are loaded only by `src/pages/api/live-alerts.json.ts` if a live feed times out, and stay out of client JavaScript

- `gdacs_alerts.json` (UN and European Commission GDACS alerts)
- `nasa_eonet_live.json` (NASA EONET weather events)
- `reliefweb_disasters.json` (UN OCHA ReliefWeb disaster reports)

Run `npm run refresh-sources` from the repo root to fetch and verify fresh snapshots.
