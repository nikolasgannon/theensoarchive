import assert from 'node:assert/strict';
import test from 'node:test';
import { hasConfiguredTrackers, isProductionTrackingHost } from './analytics';

test('isProductionTrackingHost allows only ensoarchive.info and its subdomains', () => {
  assert.equal(isProductionTrackingHost('ensoarchive.info'), true);
  assert.equal(isProductionTrackingHost('www.ensoarchive.info'), true);
  assert.equal(isProductionTrackingHost('ENSOARCHIVE.INFO'), true);
  assert.equal(isProductionTrackingHost('localhost'), false);
  assert.equal(isProductionTrackingHost('127.0.0.1'), false);
  assert.equal(isProductionTrackingHost('ensoarchive-info.vercel.app'), false);
  assert.equal(isProductionTrackingHost('fakeensoarchive.info'), false);
});

test('hasConfiguredTrackers gates trackers to production builds with real IDs', () => {
  assert.equal(hasConfiguredTrackers({ PROD: false, PUBLIC_GA4_ID: 'G-TEST1234' }), false);
  assert.equal(hasConfiguredTrackers({ PROD: true }), false);
  assert.equal(hasConfiguredTrackers({ PROD: true, PUBLIC_UMAMI_URL: 'https://stats.example.com' }), false);
  assert.equal(hasConfiguredTrackers({ PROD: true, PUBLIC_GA4_ID: 'G-TEST1234' }), true);
  assert.equal(
    hasConfiguredTrackers({
      PROD: true,
      PUBLIC_UMAMI_URL: 'https://stats.example.com/script.js',
      PUBLIC_UMAMI_WEBSITE_ID: 'abc-123',
    }),
    true,
  );
});
