import assert from 'node:assert/strict';
import test from 'node:test';
import { RELIEF_CATEGORIES } from '../data/categories';
import { RELIEF_SERVICES } from '../data/services';
import {
  buildServiceLanguagePrompt,
  buildServiceShareText,
  buildUpdateLanguagePrompt,
} from './share';

test('buildServiceShareText includes full service details, phone, hours, and official URL', () => {
  const guayaquil = RELIEF_SERVICES.find((s) => s.id === 'ec-guayaquil-municipio');
  assert.ok(guayaquil);

  const shareText = buildServiceShareText(guayaquil, {
    country: 'Ecuador',
    city: 'Guayaquil',
    language: 'Spanish',
  });

  assert.ok(shareText.includes('Municipio de Guayaquil'));
  assert.ok(shareText.includes('911'));
  assert.ok(shareText.includes('https://www.guayaquil.gob.ec/'));
  assert.ok(shareText.includes('Guayaquil, Ecuador'));
  assert.ok(shareText.includes(guayaquil.servicesProvidedInline));
});

test('buildServiceLanguagePrompt carries info, link, directions/navigation help, and follow-up questions in user language', () => {
  const guayaquil = RELIEF_SERVICES.find((s) => s.id === 'ec-guayaquil-municipio');
  const housingCategory = RELIEF_CATEGORIES.find((c) => c.id === 'housing-evacuation');
  assert.ok(guayaquil);
  assert.ok(housingCategory);

  const prompt = buildServiceLanguagePrompt(
    guayaquil,
    { country: 'Ecuador', city: 'Guayaquil', language: 'Spanish' },
    housingCategory,
  );

  assert.ok(prompt.includes('Please reply only in Spanish'));
  assert.ok(prompt.includes('Guayaquil, Ecuador'));
  assert.ok(prompt.includes('https://www.guayaquil.gob.ec/'));
  assert.ok(prompt.includes('911'));
  assert.ok(prompt.toLowerCase().includes('directions'));
  assert.ok(prompt.toLowerCase().includes('navigate'));
  assert.ok(prompt.toLowerCase().includes('fill in the blanks'));
  assert.ok(prompt.includes(housingCategory.shortTermSteps[0]));
  assert.ok(prompt.includes(housingCategory.longTermSteps[0]));
});

test('buildUpdateLanguagePrompt targets the user selected language and asks follow-up questions', () => {
  const prompt = buildUpdateLanguagePrompt(
    {
      id: 'test-update',
      title: 'Flood update in Ecuador',
      summary: 'Heavy coastal rainfall reported.',
      body: ['Heavy coastal rainfall reported across Guayas.'],
      publishedAt: '2026-12-08T00:00:00Z',
      formattedDate: '8 Dec 2026',
      source: 'GDACS',
      url: 'https://www.gdacs.org/',
    },
    { country: 'Ecuador', city: 'Guayaquil', language: 'Arabic' },
  );

  assert.ok(prompt.includes('Please reply only in Arabic'));
  assert.ok(prompt.includes('https://www.gdacs.org/'));
  assert.ok(prompt.includes('Flood update in Ecuador'));
  assert.ok(prompt.toLowerCase().includes('questions'));
});
