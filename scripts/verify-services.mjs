import { RELIEF_SERVICES } from '../src/data/services.ts';
import { ISO_COUNTRIES } from '../src/data/countries.ts';
import { RELIEF_CATEGORIES } from '../src/data/categories.ts';

const checkUrls = process.argv.includes('--check-urls');

const validCountries = new Set(['*', ...ISO_COUNTRIES]);
const validCategories = new Set(RELIEF_CATEGORIES.map((c) => c.id));
const validSubOptions = new Set(
  RELIEF_CATEGORIES.flatMap((c) => c.subOptions.map((s) => s.id)),
);

const seenIds = new Set();
const seenUrls = new Map();
const errors = [];

const categoryCounts = new Map();
const localCategoryCounts = new Map();
for (const cat of RELIEF_CATEGORIES) {
  categoryCounts.set(cat.id, 0);
  localCategoryCounts.set(cat.id, 0);
}

const localCountryCounts = new Map();
const allCountries = new Set();
let localCount = 0;

for (const service of RELIEF_SERVICES) {
  if (seenIds.has(service.id)) {
    errors.push(`Duplicate service ID: ${service.id}`);
  }
  seenIds.add(service.id);

  if (typeof service.url !== 'string' || !/^https:\/\/.+/.test(service.url)) {
    errors.push(`Invalid https:// URL on ${service.id}: ${service.url}`);
  } else {
    const normUrl = service.url.replace(/\/+$/, '').toLowerCase();
    if (seenUrls.has(normUrl)) {
      errors.push(`Duplicate URL on ${service.id} (used by ${seenUrls.get(normUrl)}): ${service.url}`);
    } else {
      seenUrls.set(normUrl, service.id);
    }
  }

  if (!Array.isArray(service.countries) || service.countries.length === 0) {
    errors.push(`Service ${service.id} must list at least one country`);
  } else {
    for (const country of service.countries) {
      if (!validCountries.has(country)) {
        errors.push(`Unknown country "${country}" in ${service.id}`);
      }
      if (country !== '*') {
        allCountries.add(country);
      }
    }
  }

  if (!Array.isArray(service.categories) || service.categories.length === 0) {
    errors.push(`Service ${service.id} must list at least one category`);
  } else {
    for (const category of service.categories) {
      if (!validCategories.has(category)) {
        errors.push(`Unknown category "${category}" in ${service.id}`);
      } else {
        categoryCounts.set(category, (categoryCounts.get(category) ?? 0) + 1);
        if (service.jurisdiction === 'local') {
          localCategoryCounts.set(category, (localCategoryCounts.get(category) ?? 0) + 1);
        }
      }
    }
  }

  if (Array.isArray(service.subOptions)) {
    for (const sub of service.subOptions) {
      if (!validSubOptions.has(sub)) {
        errors.push(`Unknown subOption "${sub}" in ${service.id}`);
      }
    }
  }

  if (service.jurisdiction === 'local') {
    localCount += 1;
    if (!Array.isArray(service.cities) || service.cities.length === 0) {
      errors.push(`Local service ${service.id} must have a non-empty cities array`);
    } else {
      for (const city of service.cities) {
        if (city !== city.toLowerCase()) {
          errors.push(`Local service ${service.id} has non-lowercase city "${city}"`);
        }
      }
    }

    for (const country of service.countries) {
      if (country !== '*') {
        localCountryCounts.set(country, (localCountryCounts.get(country) ?? 0) + 1);
      }
    }
  }
}

console.log('=== ENSO Relief Services Verification ===');
console.log(`TOTAL_SERVICES: ${RELIEF_SERVICES.length}`);
console.log(`LOCAL_SERVICES: ${localCount}`);
console.log(`CURATED_COUNTRIES: ${allCountries.size}`);
console.log(`LOCAL_COUNTRIES: ${localCountryCounts.size}`);

console.log('\nPer-category counts (local / total):');
for (const cat of RELIEF_CATEGORIES) {
  console.log(
    `  ${cat.id.padEnd(20)} ${String(localCategoryCounts.get(cat.id) ?? 0).padStart(4)} local / ${String(categoryCounts.get(cat.id) ?? 0).padStart(4)} total`,
  );
}

console.log('\nPer-country local counts:');
const sortedCountries = [...localCountryCounts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
for (const [country, count] of sortedCountries) {
  console.log(`  ${country.padEnd(32)} ${count}`);
}

if (checkUrls) {
  console.log('\nChecking unique URLs (--check-urls)...');
  const uniqueUrls = [...new Set(RELIEF_SERVICES.map((s) => s.url))];
  const urlFailures = [];
  const concurrency = 10;
  let index = 0;

  async function worker() {
    while (index < uniqueUrls.length) {
      const current = uniqueUrls[index++];
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 8000);
        let res = await fetch(current, {
          method: 'HEAD',
          redirect: 'follow',
          signal: controller.signal,
          headers: { 'User-Agent': 'ENSO-Service-Verifier/1.0' },
        });
        if (res.status === 405 || res.status === 403 || res.status >= 500) {
          res = await fetch(current, {
            method: 'GET',
            redirect: 'follow',
            signal: controller.signal,
            headers: { 'User-Agent': 'ENSO-Service-Verifier/1.0' },
          });
        }
        clearTimeout(timer);
        if (res.status !== 200 && res.status !== 403) {
          urlFailures.push(`${res.status} ${current}`);
        }
      } catch (err) {
        urlFailures.push(`ERR ${current} (${err?.message ?? 'failed'})`);
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  if (urlFailures.length > 0) {
    console.log(`URL check found ${urlFailures.length} non-200/403 URLs:`);
    for (const f of urlFailures) {
      console.log(`  ${f}`);
    }
    errors.push(`${urlFailures.length} URL(s) failed live check`);
  } else {
    console.log(`All ${uniqueUrls.length} unique URLs returned HTTP 200 or 403.`);
  }
}

if (errors.length > 0) {
  console.error(`\nFAILED with ${errors.length} error(s):`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
} else {
  console.log('\nPASSED: 0 validation errors.');
}
