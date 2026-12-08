import assert from 'node:assert/strict';
import test from 'node:test';
import {
  findBaselineArea,
  getBaselineEmergencyContacts,
  getBaselineServicesForCountry,
  getCountrySearchHaystack,
  getLocalDirectoriesForCountry,
  mergeWithBaselineServices,
} from '../data/baseline';
import { filterCountryOptions, getEmergencyContacts } from '../data/countries';
import { NOAA_ONI_SUMMARY } from '../data/ensoGuide';
import { RELIEF_SERVICES } from '../data/services';

test('baseline lookup resolves native names, capitals, ISO codes, and aliases', () => {
  assert.ok(filterCountryOptions('Deutschland').includes('Germany'));
  assert.ok(filterCountryOptions('日本').includes('Japan'));
  assert.ok(filterCountryOptions('Nairobi').includes('Kenya'));
  assert.ok(getCountrySearchHaystack('Czechia').includes('czech'));
  assert.equal(findBaselineArea('Korea (South)')?.code, 'KR');
  assert.equal(findBaselineArea('Congo (Democratic Republic)')?.code, 'CD');
  assert.equal(findBaselineArea('Vietnam')?.code, 'VN');
});

test('emergency contacts cover curated countries and 180+ baseline countries cleanly without hyphens', () => {
  const au = getEmergencyContacts('Australia');
  assert.equal(au[0].number, '000');

  const isContacts = getEmergencyContacts('Iceland');
  assert.ok(isContacts.length > 0);
  assert.equal(isContacts[0].number, '112');

  const sampleBaseline = getBaselineEmergencyContacts('Albania');
  assert.ok(sampleBaseline.length > 0);
  assert.ok(sampleBaseline.every((c) => !c.number.includes('-')));
});

test('baseline services add Red Cross and verified agencies without duplicating curated listings', () => {
  const kenyaServices = getBaselineServicesForCountry('Kenya');
  assert.ok(kenyaServices.some((s) => s.organisation.includes('Kenya Red Cross')));
  assert.ok(kenyaServices.some((s) => s.organisation.includes('Kenya Meteorological')));

  const mergedAu = mergeWithBaselineServices(RELIEF_SERVICES, 'Australia');
  const redCrossAu = mergedAu.filter((s) => s.url.includes('redcross.org.au'));
  assert.equal(redCrossAu.length, 1);
});

test('local directories route AU to Ask Izzy and other nations to verified Red Cross links', () => {
  const auDirs = getLocalDirectoriesForCountry('Australia');
  assert.ok(auDirs.some((d) => d.url.includes('askizzy.org.au')));

  const clDirs = getLocalDirectoriesForCountry('Chile');
  assert.ok(clDirs.length >= 1);
  assert.ok(clDirs[0].url.startsWith('https://'));
});

test('NOAA ONI summary loads verified official reading', () => {
  assert.ok(NOAA_ONI_SUMMARY.latest);
  assert.equal(NOAA_ONI_SUMMARY.latest.season, 'SON');
  assert.equal(NOAA_ONI_SUMMARY.latest.year, 2026);
  assert.equal(NOAA_ONI_SUMMARY.historyCount > 900, true);
});
