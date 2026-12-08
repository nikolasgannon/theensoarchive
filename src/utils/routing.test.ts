import test from 'node:test';
import assert from 'node:assert/strict';
import { RELIEF_CATEGORIES } from '../data/categories';
import { COUNTRY_OPTIONS, ISO_COUNTRIES } from '../data/countries';
import { LANGUAGES } from '../data/languages';
import { RELIEF_SERVICES } from '../data/services';
import { buildContextStripParts, filterAndSortServices } from './routing';

test('country list contains all 249 ISO countries plus Global (250 total)', () => {
  assert.equal(ISO_COUNTRIES.length, 249);
  assert.equal(COUNTRY_OPTIONS.length, 250);
  assert.equal(COUNTRY_OPTIONS[0], 'Global');
  assert.equal(new Set(COUNTRY_OPTIONS).size, 250);
});

test('language list contains exactly 50 unique languages', () => {
  assert.equal(LANGUAGES.length, 50);
  assert.equal(new Set(LANGUAGES).size, 50);
});

test('default category descriptions are globally applicable without Centrelink', () => {
  assert.equal(RELIEF_CATEGORIES.length, 9);
  for (const cat of RELIEF_CATEGORIES) {
    assert.equal(cat.sublabel.toLowerCase().includes('centrelink'), false);
    assert.ok(cat.subOptions.length >= 3 && cat.subOptions.length <= 4);
  }
});

test('hierarchical routing orders Local -> State -> National -> International for Sydney, Australia', () => {
  const results = filterAndSortServices({
    services: RELIEF_SERVICES,
    settings: { country: 'Australia', city: 'Sydney', language: 'English' },
    categoryId: 'housing-evacuation',
  });

  assert.ok(results.length >= 4);
  const rankMap = { local: 0, state: 1, national: 2, international: 3 };
  for (let i = 1; i < results.length; i += 1) {
    assert.ok(
      rankMap[results[i - 1].jurisdiction] <= rankMap[results[i].jurisdiction],
      `Expected ${results[i - 1].jurisdiction} <= ${results[i].jurisdiction}`,
    );
  }
  assert.equal(results[0].jurisdiction, 'local');
  assert.ok(results.some((r) => r.jurisdiction === 'state'));
  assert.ok(results.some((r) => r.jurisdiction === 'national'));
  assert.ok(results.some((r) => r.jurisdiction === 'international'));
});

test('Global location returns strictly international humanitarian agencies', () => {
  const results = filterAndSortServices({
    services: RELIEF_SERVICES,
    settings: { country: 'Global', city: '', language: 'Spanish' },
    categoryId: 'food-water',
  });

  assert.ok(results.length >= 2);
  assert.ok(results.every((r) => r.jurisdiction === 'international'));
});

test('context strip uses vertical pipes and never joins location with commas', () => {
  const parts = buildContextStripParts({
    categoryTitle: 'Housing & Evacuation',
    subOptionLabel: 'Find an open evacuation or relief centre nearby',
    settings: { country: 'Australia', city: 'Sydney', language: 'English' },
  });
  const joined = parts.join(' | ');
  assert.equal(joined.includes(','), false);
  assert.equal(
    joined,
    'Housing & Evacuation | Find an open evacuation or relief centre nearby | Sydney | Australia',
  );
});
