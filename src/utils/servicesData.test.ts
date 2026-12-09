import test from 'node:test';
import assert from 'node:assert/strict';
import { RELIEF_SERVICES } from '../data/services';
import { ISO_COUNTRIES } from '../data/countries';
import { RELIEF_CATEGORIES } from '../data/categories';

test('all relief services have unique IDs, unique HTTPS URLs, canonical countries, and valid categories', () => {
  const seenIds = new Set<string>();
  const seenUrls = new Set<string>();
  const validCountries = new Set(['*', ...ISO_COUNTRIES]);
  const validCategories = new Set(RELIEF_CATEGORIES.map((c) => c.id));

  for (const service of RELIEF_SERVICES) {
    assert.equal(seenIds.has(service.id), false, `Duplicate service ID: ${service.id}`);
    seenIds.add(service.id);

    assert.match(service.url, /^https:\/\//, `Service ${service.id} must use https://`);
    const normUrl = service.url.replace(/\/+$/, '').toLowerCase();
    assert.equal(seenUrls.has(normUrl), false, `Duplicate service URL (${service.id}): ${service.url}`);
    seenUrls.add(normUrl);
    assert.ok(service.countries.length > 0, `Service ${service.id} must list at least one country`);
    for (const country of service.countries) {
      assert.ok(validCountries.has(country), `Unknown country "${country}" in ${service.id}`);
    }

    assert.ok(service.categories.length > 0, `Service ${service.id} must list at least one category`);
    for (const category of service.categories) {
      assert.ok(validCategories.has(category), `Unknown category "${category}" in ${service.id}`);
    }
  }
});
