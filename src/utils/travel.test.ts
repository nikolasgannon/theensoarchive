import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateDistanceKm, estimateTravelTimes, formatDuration } from './travel';

test('calculateDistanceKm computes accurate Sydney to Parramatta distance (~19 km)', () => {
  const sydneyCbd = { lat: -33.8688, lng: 151.2093 };
  const parramatta = { lat: -33.815, lng: 151.0011 };
  const km = calculateDistanceKm(sydneyCbd, parramatta);
  assert.ok(km > 18 && km < 22, `Unexpected distance: ${km}`);
});

test('estimateTravelTimes returns remote flag when service has no coordinates', () => {
  const estimate = estimateTravelTimes({ lat: -33.8688, lng: 151.2093 }, undefined);
  assert.equal(estimate.isRemote, true);
});

test('estimateTravelTimes computes logical ordering: drive <= transit <= walk for urban distances', () => {
  const user = { lat: -33.8688, lng: 151.2093 };
  const service = { lat: -33.8915, lng: 151.2767 }; // Bondi (~6.5 km)
  const estimate = estimateTravelTimes(user, service);
  assert.equal(estimate.isRemote, false);
  assert.ok(estimate.driveMinutes <= estimate.transitMinutes);
  assert.ok(estimate.transitMinutes <= estimate.walkMinutes);
});

test('formatDuration formats minutes and hours cleanly', () => {
  assert.equal(formatDuration(12), '12 min');
  assert.equal(formatDuration(60), '1 hr');
  assert.equal(formatDuration(85), '1 hr 25 min');
});
