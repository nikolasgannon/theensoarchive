import assert from 'node:assert/strict';
import test from 'node:test';
import {
  mergeAndSortAlerts,
  normalizeNasaEonetEvents,
  parseGdacsXml,
  parseReliefWebDisastersXml,
} from './liveAlerts';

test('parseGdacsXml filters to weather event types and extracts alert metadata', () => {
  const xml = `
    <rss xmlns:gdacs="http://www.gdacs.org">
      <channel>
        <item>
          <title>Orange flood alert in Philippines</title>
          <link>https://www.gdacs.org/report.aspx?eventid=1</link>
          <pubDate>Tue, 08 Dec 2026 02:00:00 GMT</pubDate>
          <description>Severe flooding reported.</description>
          <gdacs:eventtype>FL</gdacs:eventtype>
          <gdacs:alertlevel>Orange</gdacs:alertlevel>
          <gdacs:country>Philippines</gdacs:country>
        </item>
        <item>
          <title>Earthquake alert</title>
          <link>https://www.gdacs.org/report.aspx?eventid=2</link>
          <pubDate>Tue, 08 Dec 2026 01:00:00 GMT</pubDate>
          <gdacs:eventtype>EQ</gdacs:eventtype>
        </item>
      </channel>
    </rss>
  `;
  const alerts = parseGdacsXml(xml);
  assert.equal(alerts.length, 1);
  assert.equal(alerts[0].category, 'Flood');
  assert.equal(alerts[0].alertLevel, 'Orange');
  assert.equal(alerts[0].country, 'Philippines');
});

test('normalizeNasaEonetEvents supports live API shape and bundled snapshot shape', () => {
  const alerts = normalizeNasaEonetEvents([
    {
      id: 'EONET_1',
      title: 'Tropical Cyclone Xavier',
      categories: [{ title: 'Severe Storms' }],
      geometry: [{ date: '2026-12-08T00:00:00Z', coordinates: [152.1, -18.4] }],
      sources: [{ url: 'https://www.gdacs.org/example' }],
    },
    {
      id: 'EONET_2',
      title: 'Bushfire Alert',
      categories: ['Wildfires'],
      date: '2026-12-07T12:00:00Z',
      coordinates: [151.2, -33.8],
      sourceUrl: 'https://earthobservatory.nasa.gov/example',
    },
  ]);
  assert.equal(alerts.length, 2);
  assert.deepEqual(alerts[0].coordinates, [152.1, -18.4]);
  assert.equal(alerts[1].category, 'Wildfires');
});

test('parseReliefWebDisastersXml filters weather disasters and mergeAndSortAlerts deduplicates', () => {
  const xml = `
    <rss>
      <channel>
        <item>
          <title>Peru: Floods - Dec 2026</title>
          <link>https://reliefweb.int/disaster/fl-2026-0001-per</link>
          <pubDate>Mon, 07 Dec 2026 08:00:00 GMT</pubDate>
          <description><![CDATA[<p>Heavy rainfall caused flash flooding.</p>]]></description>
        </item>
        <item>
          <title>Example: Cholera Outbreak</title>
          <link>https://reliefweb.int/disaster/ep-2026-0002</link>
          <pubDate>Mon, 07 Dec 2026 08:00:00 GMT</pubDate>
          <description>Public health response.</description>
        </item>
      </channel>
    </rss>
  `;
  const parsed = parseReliefWebDisastersXml(xml);
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].country, 'Peru');

  const merged = mergeAndSortAlerts([parsed, parsed]);
  assert.equal(merged.length, 1);
});

test('parseGdacsXml produces unique IDs for long titles sharing the same prefix', () => {
  const xml = `
    <rss xmlns:gdacs="http://www.gdacs.org">
      <channel>
        <item>
          <title>Green forest fire notification in Central African Republic region north</title>
          <link>https://www.gdacs.org/report.aspx?eventid=101</link>
          <pubDate>Tue, 08 Dec 2026 02:00:00 GMT</pubDate>
          <gdacs:eventtype>WF</gdacs:eventtype>
        </item>
        <item>
          <title>Green forest fire notification in Central African Republic region south</title>
          <link>https://www.gdacs.org/report.aspx?eventid=102</link>
          <pubDate>Tue, 08 Dec 2026 03:00:00 GMT</pubDate>
          <gdacs:eventtype>WF</gdacs:eventtype>
        </item>
      </channel>
    </rss>
  `;
  const alerts = parseGdacsXml(xml);
  assert.equal(alerts.length, 2);
  assert.notEqual(alerts[0].id, alerts[1].id);
});
