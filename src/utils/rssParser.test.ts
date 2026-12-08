import test from 'node:test';
import assert from 'node:assert/strict';
import { parseFeedXml, sanitiseHttpUrl, stripHtmlToText } from './rssParser';

test('sanitiseHttpUrl allows https/http and blocks javascript and data schemes', () => {
  assert.equal(sanitiseHttpUrl('https://www.bom.gov.au/climate/enso/'), 'https://www.bom.gov.au/climate/enso/');
  assert.equal(sanitiseHttpUrl('javascript:alert(1)'), null);
  assert.equal(sanitiseHttpUrl('data:text/html,<script>alert(1)</script>'), null);
});

test('stripHtmlToText removes scripts and tags cleanly', () => {
  const cleaned = stripHtmlToText('<p>Hello &amp; <b>welcome</b><script>evil()</script></p>');
  assert.equal(cleaned, 'Hello & welcome');
});

test('parseFeedXml parses RSS items safely and skips unsafe links', () => {
  const xml = `
    <rss version="2.0">
      <channel>
        <item>
          <title><![CDATA[ENSO Outlook Update &amp; Advisory]]></title>
          <link>https://www.climate.gov/enso-outlook</link>
          <pubDate>Tue, 01 Dec 2026 08:00:00 GMT</pubDate>
          <description><![CDATA[<p>Pacific sea surface temperatures show warming across Niño 3.4.</p>]]></description>
        </item>
        <item>
          <title>Malicious Entry</title>
          <link>javascript:alert(1)</link>
          <description>Should be skipped</description>
        </item>
      </channel>
    </rss>
  `;

  const items = parseFeedXml(xml, 'NOAA Climate.gov', 5);
  assert.equal(items.length, 1);
  assert.equal(items[0].title, 'ENSO Outlook Update & Advisory');
  assert.equal(items[0].url, 'https://www.climate.gov/enso-outlook');
  assert.equal(items[0].source, 'NOAA Climate.gov');
  assert.ok(items[0].summary.includes('Niño 3.4'));
});
