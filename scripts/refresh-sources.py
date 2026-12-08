#!/usr/bin/env python3
"""Refresh and verify external public data snapshots in src/data/sources/."""

from __future__ import annotations

import json
import os
import re
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(REPO_ROOT, "src", "data", "sources")
UA = "TheENSOArchive-DataBuilder/1.0 (+https://ensoarchive.info)"
IFRC_FALLBACK = "https://www.ifrc.org/national-societies-directory"

UNINHABITED = {
    "Ashmore and Cartier Islands",
    "Bassas da India",
    "Bird Island",
    "Bouvet Island",
    "British Indian Ocean Territory",
    "Clipperton Island",
    "Europa Island",
    "Glorioso Island",
    "Heard Island and McDonald Islands",
    "Juan de Nova Island",
    "Kuril islands",
    "Liancourt Rocks",
    "Paracel Islands",
    "Senkaku Islands",
    "South Georgia and the South Sandwich Island",
    "Tromelin Island",
}


def fetch_text(url: str, accept: str = "*/*", timeout: int = 30) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": accept})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read().decode("utf-8", errors="replace")


def verify_https_url(url: str, fallback: str | None = None) -> str | None:
    clean = (url or "").strip()
    if not clean or clean == IFRC_FALLBACK:
        return fallback
    if clean.startswith("http://"):
        clean = "https://" + clean[len("http://") :]
    for method in ("HEAD", "GET"):
        try:
            req = urllib.request.Request(clean, method=method, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=6) as resp:
                final = resp.geturl()
                if 200 <= resp.status < 400 and final.startswith("https://") and "suspendedpage" not in final:
                    return final
        except Exception:
            if method == "HEAD":
                continue
    return fallback


def write_json(filename: str, payload: object) -> None:
    os.makedirs(OUT_DIR, exist_ok=True)
    path = os.path.join(OUT_DIR, filename)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2, ensure_ascii=False)
    print(f"Saved {filename}")


def refresh_noaa_oni() -> None:
    url = "https://www.cpc.ncep.noaa.gov/data/indices/oni.ascii.txt"
    lines = [ln.strip() for ln in fetch_text(url).splitlines() if ln.strip()]
    records = []
    for ln in lines[1:]:
        parts = ln.split()
        if len(parts) < 4:
            continue
        season, year, total, anom = parts[0], int(parts[1]), float(parts[2]), float(parts[3])
        phase = "El Niño" if anom >= 0.5 else "La Niña" if anom <= -0.5 else "ENSO-Neutral"
        records.append({"season": season, "year": year, "totalSST": total, "anomaly": anom, "phase": phase})
    write_json(
        "noaa_oni.json",
        {
            "source": "NOAA Climate Prediction Center (ONI)",
            "sourceUrl": url,
            "latest": records[-1] if records else None,
            "recent24": records[-24:],
            "historyCount": len(records),
        },
    )


def refresh_gdacs() -> None:
    root = ET.fromstring(fetch_text("https://www.gdacs.org/xml/rss.xml"))
    ns = {"gdacs": "http://www.gdacs.org"}
    labels = {"FL": "Flood", "TC": "Tropical Cyclone", "DR": "Drought", "WF": "Wildfire"}
    alerts = []
    for item in root.findall("./channel/item"):
        code = (item.findtext("gdacs:eventtype", "", ns) or "").strip().upper()
        if code not in labels:
            continue
        alerts.append(
            {
                "title": (item.findtext("title") or "").strip(),
                "type": labels[code],
                "alertLevel": (item.findtext("gdacs:alertlevel", "", ns) or "").strip(),
                "country": (item.findtext("gdacs:country", "", ns) or "").strip(),
                "pubDate": (item.findtext("pubDate") or "").strip(),
                "link": (item.findtext("link") or "").strip(),
                "description": (item.findtext("description") or "").strip(),
            }
        )
    write_json("gdacs_alerts.json", alerts)


def refresh_nasa_eonet() -> None:
    url = "https://eonet.gsfc.nasa.gov/api/v3/events?status=open&category=wildfires,severeStorms,floods,drought&limit=60"
    data = json.loads(fetch_text(url, accept="application/json"))
    events = []
    for e in data.get("events", []):
        cats = [c.get("title") for c in e.get("categories", []) if c.get("title")]
        sources = [s.get("url") for s in e.get("sources", []) if s.get("url")]
        geom = e.get("geometry") or []
        latest = geom[-1] if geom else {}
        events.append(
            {
                "id": e.get("id"),
                "title": e.get("title"),
                "categories": cats,
                "date": latest.get("date"),
                "coordinates": latest.get("coordinates"),
                "sourceUrl": sources[0] if sources else e.get("link"),
            }
        )
    write_json("nasa_eonet_live.json", events)


def refresh_reliefweb() -> None:
    root = ET.fromstring(fetch_text("https://reliefweb.int/disasters/rss.xml"))
    keywords = ("flood", "drought", "cyclone", "storm", "hurricane", "typhoon", "wildfire", "heat wave", "landslide")
    disasters = []
    for item in root.findall("./channel/item"):
        title = (item.findtext("title") or "").strip()
        desc = (item.findtext("description") or "").strip()
        if not any(kw in f"{title} {desc}".lower() for kw in keywords):
            continue
        disasters.append(
            {
                "title": title,
                "date": (item.findtext("pubDate") or "").strip(),
                "url": (item.findtext("link") or "").strip(),
                "summary": desc,
            }
        )
    write_json("reliefweb_disasters.json", disasters)


def refresh_national_agencies() -> None:
    query = """
    SELECT DISTINCT ?countryCode ?countryLabel ?agencyLabel ?typeLabel ?website WHERE {
      VALUES ?type { wd:Q28060193 wd:Q1266087 wd:Q7079212 }
      ?agency wdt:P31 ?type .
      ?agency wdt:P17 ?country .
      ?country wdt:P297 ?countryCode .
      ?agency wdt:P856 ?website .
      FILTER NOT EXISTS { ?agency wdt:P576 ?dissolved . }
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
    }
    LIMIT 600
    """
    url = "https://query.wikidata.org/sparql?" + urllib.parse.urlencode({"query": query})
    rows = json.loads(fetch_text(url, accept="application/sparql-results+json", timeout=45))["results"]["bindings"]
    candidates = []
    seen = set()
    for r in rows:
        code = r["countryCode"]["value"].upper()
        name = r["agencyLabel"]["value"].strip()
        site = r["website"]["value"].strip()
        if name.startswith("Q") and name[1:].isdigit():
            continue
        key = (code, site.lower().rstrip("/"))
        if key in seen:
            continue
        seen.add(key)
        kind = "emergency" if "emergency" in r.get("typeLabel", {}).get("value", "").lower() else "meteorological"
        candidates.append(
            {
                "countryCode": code,
                "countryName": r["countryLabel"]["value"].strip(),
                "agencyName": name,
                "agencyType": kind,
                "url": site,
            }
        )

    def check(item: dict) -> dict | None:
        verified = verify_https_url(item["url"], fallback=None)
        return {**item, "url": verified} if verified else None

    with ThreadPoolExecutor(max_workers=24) as pool:
        verified = [x for x in pool.map(check, candidates) if x]

    grouped: dict[str, list[dict]] = {}
    for item in verified:
        grouped.setdefault(item["countryCode"], []).append(item)
    sorted_grouped = {
        code: sorted(items, key=lambda x: (x["agencyType"], x["agencyName"].lower()))
        for code, items in sorted(grouped.items())
    }
    write_json("national_disaster_agencies.json", sorted_grouped)


def refresh_global_baseline() -> None:
    ifrc_raw = []
    next_url: str | None = "https://goadmin.ifrc.org/api/v2/country/?limit=300"
    while next_url:
        page = json.loads(fetch_text(next_url, accept="application/json"))
        ifrc_raw.extend(page.get("results", []))
        next_url = page.get("next")

    emerg_raw = json.loads(
        fetch_text("https://raw.githubusercontent.com/EmergencyNumbersAPI/data/master/data.json", accept="application/json")
    )
    records = emerg_raw.get("data") if isinstance(emerg_raw, dict) and isinstance(emerg_raw.get("data"), list) else emerg_raw
    if isinstance(records, dict):
        records = list(records.values())
    emergencies = {}
    for item in records:
        if not isinstance(item, dict):
            continue
        code = ((item.get("Country") or {}).get("ISOCode") or "").strip().upper()
        if not code:
            continue

        def first_num(field: str) -> str | None:
            vals = [str(v).strip() for v in ((item.get(field) or {}).get("All") or []) if v and str(v).strip()]
            return vals[0] if vals else None

        nums = []
        dispatch, police, ambulance, fire = (
            first_num("Dispatch"),
            first_num("Police"),
            first_num("Ambulance"),
            first_num("Fire"),
        )
        if dispatch:
            nums.append({"label": "Emergency", "number": dispatch})
        else:
            if police:
                nums.append({"label": "Police", "number": police})
            if ambulance and ambulance != police:
                nums.append({"label": "Ambulance", "number": ambulance})
            if fire and fire not in (police, ambulance):
                nums.append({"label": "Fire", "number": fire})
        if nums:
            emergencies[code] = nums

    countries_meta = {
        c["cca2"].upper(): c
        for c in json.loads(
            fetch_text("https://raw.githubusercontent.com/mledoze/countries/master/countries.json", accept="application/json")
        )
        if isinstance(c, dict) and c.get("cca2")
    }

    areas = []
    for item in ifrc_raw:
        if not item.get("society_name"):
            continue
        name = (item.get("name") or "").strip()
        if name in UNINHABITED:
            continue
        code = (item.get("iso") or "").strip().upper()
        society = (item.get("society_name") or "").strip()
        slug = re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")
        is_region = "Region" in name or name in ("IFRC", "ICRC", "Benelux")
        meta = countries_meta.get(code, {})
        native_names = []
        native_block = meta.get("name", {}).get("native") or meta.get("name", {}).get("nativeName") or {}
        for entry in native_block.values():
            common = entry.get("common") if isinstance(entry, dict) else None
            if common and common not in native_names:
                native_names.append(common)
        areas.append(
            {
                "areaCode": code if code else slug.upper(),
                "countryCode": code,
                "areaName": name,
                "areaType": "region" if is_region else "country_or_territory",
                "service": {
                    "id": f"ifrc-{slug}",
                    "title": society,
                    "organisation": society,
                    "url": (item.get("society_url") or "").strip() or IFRC_FALLBACK,
                    "jurisdiction": "Regional" if is_region else "National",
                    "categories": [
                        "food-water",
                        "housing-evacuation",
                        "health-wellbeing",
                        "everyday-needs",
                        "support-counselling",
                    ],
                    "locationLabel": name if is_region else f"Nationwide ({name})",
                    "hours": "Varies by local branch",
                    "servicesProvided": "Emergency shelter, food parcels, first aid, and disaster recovery support",
                    "summary": f"{society} is the accredited Red Cross or Red Crescent body covering {name}. Contact local branches for emergency shelter, relief supplies, and community recovery assistance during severe weather.",
                    "eligibility": [
                        "Available to individuals and families affected by severe weather or disasters",
                        "No referral required",
                    ],
                    "accessFlags": ["Free service", "No referral required"],
                },
                "emergencyNumbers": emergencies.get(code, []),
                "region": meta.get("region", ""),
                "subregion": meta.get("subregion", ""),
                "capital": (meta.get("capital") or [""])[0],
                "nativeNames": native_names,
            }
        )

    with ThreadPoolExecutor(max_workers=24) as pool:
        checked_urls = list(pool.map(lambda a: verify_https_url(a["service"]["url"], IFRC_FALLBACK), areas))
    for area, url in zip(areas, checked_urls):
        area["service"]["url"] = url or IFRC_FALLBACK

    write_json("global_baseline_enriched.json", areas)


if __name__ == "__main__":
    refresh_noaa_oni()
    refresh_gdacs()
    refresh_nasa_eonet()
    refresh_reliefweb()
    refresh_national_agencies()
    refresh_global_baseline()
