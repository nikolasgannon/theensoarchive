import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { LANGUAGES } from '../data/languages';
import { getLanguageLocale } from '../utils/locale';

const localesDir = path.resolve(process.cwd(), 'src/i18n/locales');
const enStrings = JSON.parse(fs.readFileSync(path.join(localesDir, 'en.json'), 'utf8')) as Record<
  string,
  string
>;
const requiredKeys = Object.keys(enStrings);

test('all 50 supported languages have a complete, non-empty locale JSON file', () => {
  assert.equal(LANGUAGES.length, 50);

  for (const language of LANGUAGES) {
    const { lang } = getLanguageLocale(language);
    const baseCode = lang.split('-')[0] ?? 'en';
    const fullPath = path.join(localesDir, `${lang}.json`);
    const basePath = path.join(localesDir, `${baseCode}.json`);
    const resolvedPath = fs.existsSync(fullPath) ? fullPath : basePath;

    assert.ok(
      fs.existsSync(resolvedPath),
      `Missing locale JSON for "${language}" (tried ${lang}.json and ${baseCode}.json)`,
    );

    const parsed = JSON.parse(fs.readFileSync(resolvedPath, 'utf8')) as Record<string, string>;
    for (const key of requiredKeys) {
      assert.equal(
        typeof parsed[key],
        'string',
        `Missing key "${key}" in ${path.basename(resolvedPath)}`,
      );
      assert.ok(
        parsed[key].trim().length > 0,
        `Empty value for "${key}" in ${path.basename(resolvedPath)}`,
      );
    }
  }
});
