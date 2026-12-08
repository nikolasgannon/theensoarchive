import test from 'node:test';
import assert from 'node:assert/strict';
import { isLiveAnalyticsHost, resolveLiveHost } from './analytics';

test('resolves canonical live hostname without www prefix', () => {
  assert.equal(resolveLiveHost('https://ensoarchive.info'), 'ensoarchive.info');
  assert.equal(resolveLiveHost('https://www.ensoarchive.info/'), 'ensoarchive.info');
  assert.equal(resolveLiveHost(undefined), 'ensoarchive.info');
  assert.equal(resolveLiveHost('not-a-url'), 'ensoarchive.info');
});

test('allows only live domain and subdomains for analytics', () => {
  assert.equal(isLiveAnalyticsHost('ensoarchive.info', 'ensoarchive.info'), true);
  assert.equal(isLiveAnalyticsHost('www.ensoarchive.info', 'ensoarchive.info'), true);
  assert.equal(isLiveAnalyticsHost('localhost', 'ensoarchive.info'), false);
  assert.equal(isLiveAnalyticsHost('127.0.0.1', 'ensoarchive.info'), false);
  assert.equal(isLiveAnalyticsHost('ensoarchive-info.vercel.app', 'ensoarchive.info'), false);
  assert.equal(isLiveAnalyticsHost('fakeensoarchive.info', 'ensoarchive.info'), false);
});
