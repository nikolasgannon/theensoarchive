import test from 'node:test';
import assert from 'node:assert/strict';
import {
  detectBrowserLanguage,
  detectBrowserLocation,
  getLanguageLocale,
  getTranslateBannerCopy,
} from './locale';

test('resolves all RTL languages to dir="rtl" with accurate BCP-47 tags', () => {
  assert.deepEqual(getLanguageLocale('Arabic'), { lang: 'ar', dir: 'rtl' });
  assert.deepEqual(getLanguageLocale('Hebrew'), { lang: 'he', dir: 'rtl' });
  assert.deepEqual(getLanguageLocale('Persian (Farsi)'), { lang: 'fa', dir: 'rtl' });
  assert.deepEqual(getLanguageLocale('Persian'), { lang: 'fa', dir: 'rtl' });
  assert.deepEqual(getLanguageLocale('Farsi'), { lang: 'fa', dir: 'rtl' });
  assert.deepEqual(getLanguageLocale('Urdu'), { lang: 'ur', dir: 'rtl' });
  assert.deepEqual(getLanguageLocale('Pashto'), { lang: 'ps', dir: 'rtl' });
  assert.deepEqual(getLanguageLocale('Kurdish'), { lang: 'ku', dir: 'rtl' });
});

test('resolves LTR Latin and non-Latin languages with accurate BCP-47 tags', () => {
  assert.deepEqual(getLanguageLocale('English'), { lang: 'en-AU', dir: 'ltr' });
  assert.deepEqual(getLanguageLocale('Hindi'), { lang: 'hi', dir: 'ltr' });
  assert.deepEqual(getLanguageLocale('Mandarin Chinese'), { lang: 'zh-Hans', dir: 'ltr' });
  assert.deepEqual(getLanguageLocale('Japanese'), { lang: 'ja', dir: 'ltr' });
  assert.deepEqual(getLanguageLocale('Korean'), { lang: 'ko', dir: 'ltr' });
  assert.deepEqual(getLanguageLocale('Thai'), { lang: 'th', dir: 'ltr' });
  assert.deepEqual(getLanguageLocale('Māori'), { lang: 'mi', dir: 'ltr' });
  assert.deepEqual(getLanguageLocale('Spanish'), { lang: 'es', dir: 'ltr' });
});

test('falls back safely to en-AU LTR for empty or unknown values', () => {
  assert.deepEqual(getLanguageLocale(''), { lang: 'en-AU', dir: 'ltr' });
  assert.deepEqual(getLanguageLocale(null), { lang: 'en-AU', dir: 'ltr' });
  assert.deepEqual(getLanguageLocale(undefined), { lang: 'en-AU', dir: 'ltr' });
  assert.deepEqual(getLanguageLocale('Unknown Tongue'), { lang: 'en-AU', dir: 'ltr' });
});

test('detectBrowserLanguage maps browser BCP-47 tags to supported languages', () => {
  assert.equal(detectBrowserLanguage(['es-EC', 'en-AU']), 'Spanish');
  assert.equal(detectBrowserLanguage(['zh-HK']), 'Cantonese');
  assert.equal(detectBrowserLanguage(['zh-CN']), 'Mandarin Chinese');
  assert.equal(detectBrowserLanguage(['ar-EG']), 'Arabic');
  assert.equal(detectBrowserLanguage(['fil-PH']), 'Filipino (Tagalog)');
  assert.equal(detectBrowserLanguage(['xx-YY']), 'English');
  assert.equal(detectBrowserLanguage([]), 'English');
});

test('detectBrowserLocation resolves timezone and fallback locale region without network calls', () => {
  assert.deepEqual(detectBrowserLocation('Australia/Sydney', ['en-AU']), {
    country: 'Australia',
    city: 'Sydney',
  });
  assert.deepEqual(detectBrowserLocation('America/Guayaquil', ['es-EC']), {
    country: 'Ecuador',
    city: 'Guayaquil',
  });
  assert.deepEqual(detectBrowserLocation('Asia/Manila', ['fil-PH']), {
    country: 'Philippines',
    city: 'Manila',
  });
  assert.deepEqual(detectBrowserLocation('Etc/Unknown', ['en-AU']), {
    country: 'Australia',
    city: '',
  });
  assert.equal(detectBrowserLocation('', []), null);
});

test('getTranslateBannerCopy returns null for English and native-language translate links for other languages', () => {
  assert.equal(getTranslateBannerCopy('English'), null);
  assert.equal(getTranslateBannerCopy(''), null);

  const es = getTranslateBannerCopy('Spanish');
  assert.ok(es);
  assert.equal(es.dir, 'ltr');
  assert.equal(es.lang, 'es');
  assert.match(es.url, /tl=es/);
  assert.ok(es.url.includes(`u=${encodeURIComponent('https://www.ensoarchive.info/')}`));
  assert.match(es.buttonLabel, /Traducir/);

  const ar = getTranslateBannerCopy('Arabic');
  assert.ok(ar);
  assert.equal(ar.dir, 'rtl');
  assert.equal(ar.lang, 'ar');
  assert.match(ar.url, /tl=ar/);

  const fj = getTranslateBannerCopy('Fijian');
  assert.ok(fj);
  assert.equal(fj.dir, 'ltr');
  assert.match(fj.url, /tl=fj/);
  assert.match(fj.buttonLabel, /Fijian/);
});
