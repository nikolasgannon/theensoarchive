import assert from 'node:assert/strict';
import test from 'node:test';
import { ISO_COUNTRIES } from '../data/countries';
import type { UpdateItem } from '../types';
import {
  buildCountryAgencyUpdates,
  getCountryMatchTerms,
  rankUpdatesForCountry,
  sanitizeRequestedCountry,
} from './updatesFilter';

test('all 249 ISO countries resolve both local portal updates and regional matching terms', () => {
  for (const country of ISO_COUNTRIES) {
    const cards = buildCountryAgencyUpdates(country);
    assert.ok(cards.length >= 1, `Missing local update portal for ${country}`);
    assert.ok(
      cards.every((c) => c.scope === 'local' && c.url.startsWith('https://')),
      `Invalid local portal card for ${country}`,
    );

    const terms = getCountryMatchTerms(country);
    assert.ok(terms.localTerms.length >= 1, `Missing local terms for ${country}`);
    assert.ok(terms.regionalTerms.length >= 1, `Missing regional terms for ${country}`);
  }
});

test('sanitizeRequestedCountry allows canonical ISO countries and rejects arbitrary input', () => {
  assert.equal(sanitizeRequestedCountry('Ecuador'), 'Ecuador');
  assert.equal(sanitizeRequestedCountry('ecuador'), 'Ecuador');
  assert.equal(sanitizeRequestedCountry('Vietnam'), 'Viet Nam');
  assert.equal(sanitizeRequestedCountry('Global'), 'Global');
  assert.equal(sanitizeRequestedCountry('http://evil.example/ssrf'), 'Global');
  assert.equal(sanitizeRequestedCountry(''), 'Global');
});

test('buildCountryAgencyUpdates returns verified local meteorological and disaster portals per country', () => {
  const ecCards = buildCountryAgencyUpdates('Ecuador');
  assert.ok(ecCards.length >= 1);
  assert.ok(ecCards.every((c) => c.scope === 'local' && c.url.startsWith('https://')));
  assert.ok(ecCards.some((c) => c.title.includes('INAMHI') || c.title.includes('SNGR')));

  const keCards = buildCountryAgencyUpdates('Kenya');
  assert.ok(keCards.length >= 1);
  assert.ok(keCards.every((c) => c.scope === 'local'));
});

test('rankUpdatesForCountry puts country reports first and excludes Australia BoM warnings for Ecuador', () => {
  const sample: UpdateItem[] = [
    {
      id: 'bom-nsw',
      title: 'NSW Severe Thunderstorm Warning',
      source: 'Bureau of Meteorology',
      publishedAt: '2026-12-08T08:00:00Z',
      formattedDate: '8 Dec 2026',
      url: 'https://www.bom.gov.au/fwo/IDZ00059.warnings_land_nsw.xml',
      summary: 'Severe storms across NSW.',
      body: ['Severe storms across NSW.'],
    },
    {
      id: 'gdacs-bosnia',
      title: 'Fire update in Bosnia and Herzegovina',
      source: 'GDACS',
      publishedAt: '2026-12-08T07:00:00Z',
      formattedDate: '8 Dec 2026',
      url: 'https://www.gdacs.org/',
      summary: 'Active fire in Bosnia.',
      body: ['Active fire in Bosnia.'],
    },
    {
      id: 'rw-ecuador',
      title: 'Ecuador: Inundaciones por ENOS 2026',
      source: 'UN OCHA ReliefWeb',
      publishedAt: '2026-12-07T12:00:00Z',
      formattedDate: '7 Dec 2026',
      url: 'https://reliefweb.int/report/ecuador/test',
      summary: 'Flooding reported across coastal provinces in Ecuador.',
      body: ['Flooding reported across Guayas and Manabi.'],
    },
    {
      id: 'noaa-global',
      title: 'NOAA ENSO Diagnostic Discussion',
      source: 'NOAA Climate Prediction Center',
      publishedAt: '2026-12-03T12:00:00Z',
      formattedDate: '3 Dec 2026',
      url: 'https://www.cpc.ncep.noaa.gov/',
      summary: 'Monthly Pacific Ocean ENSO update.',
      body: ['Monthly Pacific Ocean ENSO update.'],
    },
  ];

  const ecRanked = rankUpdatesForCountry(
    [...sample, ...buildCountryAgencyUpdates('Ecuador')],
    'Ecuador',
  );

  assert.equal(ecRanked[0].id, 'rw-ecuador');
  assert.equal(ecRanked[0].scope, 'local');
  assert.equal(
    ecRanked.some((i) => i.id === 'bom-nsw'),
    false,
    'Australia BoM warnings should not appear for Ecuador',
  );

  const noaaIdx = ecRanked.findIndex((i) => i.id === 'noaa-global');
  const bosniaIdx = ecRanked.findIndex((i) => i.id === 'gdacs-bosnia');
  assert.ok(noaaIdx < bosniaIdx, 'Global ENSO outlook should outrank unrelated distant country alerts');

  const auRanked = rankUpdatesForCountry(sample, 'Australia');
  assert.equal(auRanked[0].id, 'bom-nsw');
  assert.equal(auRanked[0].scope, 'local');
});
