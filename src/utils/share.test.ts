import assert from 'node:assert/strict';
import test from 'node:test';
import { RELIEF_CATEGORIES } from '../data/categories';
import { RELIEF_SERVICES } from '../data/services';
import {
  buildSavedListLanguagePrompt,
  buildSavedListShareText,
  buildServiceLanguagePrompt,
  buildServiceShareText,
  buildUpdateLanguagePrompt,
} from './share';

test('buildServiceShareText includes full service details, phone, access, emergency numbers, and official URL', () => {
  const guayaquil = RELIEF_SERVICES.find((s) => s.id === 'ec-guayaquil-municipio');
  assert.ok(guayaquil);

  const shareText = buildServiceShareText(guayaquil, {
    country: 'Ecuador',
    city: 'Guayaquil',
    language: 'Spanish',
    aiPromptsEnabled: true,
  });

  assert.ok(shareText.includes('Municipio de Guayaquil'));
  assert.ok(shareText.includes('911'));
  assert.ok(shareText.includes('https://www.guayaquil.gob.ec/'));
  assert.ok(shareText.includes('Guayaquil, Ecuador'));
  assert.ok(shareText.includes(guayaquil.servicesProvidedInline));
  assert.ok(shareText.includes(guayaquil.summary));
  assert.ok(shareText.includes(guayaquil.eligibility[0]));
});

test('buildSavedListShareText includes full nested info for every saved service plus local emergency numbers', () => {
  const sydney = RELIEF_SERVICES.find((s) => s.id === 'au-local-sydney-recovery');
  assert.ok(sydney);

  const fullList = buildSavedListShareText([sydney], {
    country: 'Australia',
    city: 'Sydney',
    language: 'English',
  });

  assert.ok(fullList.includes('000'));
  assert.ok(fullList.includes('132 500'));
  assert.ok(fullList.includes(sydney.name));
  assert.ok(fullList.includes(sydney.servicesProvidedInline));
  assert.ok(fullList.includes(sydney.summary));
  assert.ok(fullList.includes(sydney.eligibility[0]));
  assert.ok(fullList.includes(sydney.url));
});

test('buildServiceLanguagePrompt nests full details, safety check, travel plan, emergency contacts, and step-by-step contacting guide', () => {
  const guayaquil = RELIEF_SERVICES.find((s) => s.id === 'ec-guayaquil-municipio');
  const housingCategory = RELIEF_CATEGORIES.find((c) => c.id === 'housing-evacuation');
  assert.ok(guayaquil);
  assert.ok(housingCategory);

  const prompt = buildServiceLanguagePrompt(
    guayaquil,
    { country: 'Ecuador', city: 'Guayaquil', language: 'Spanish', aiPromptsEnabled: true },
    housingCategory,
  );

  assert.ok(prompt.includes('Please reply only in Spanish'));
  assert.ok(prompt.includes('Guayaquil, Ecuador'));
  assert.ok(prompt.includes('https://www.guayaquil.gob.ec/'));
  assert.ok(prompt.includes('911'));
  assert.ok(prompt.toLowerCase().includes('safety check'));
  assert.ok(prompt.toLowerCase().includes('travel'));
  assert.ok(prompt.toLowerCase().includes('organise my emergency contacts'));
  assert.ok(prompt.toLowerCase().includes('step-by-step'));
  assert.ok(prompt.includes(guayaquil.summary));
  assert.ok(prompt.includes(guayaquil.eligibility[0]));
  assert.ok(prompt.includes(housingCategory.shortTermSteps[0]));
  assert.ok(prompt.includes(housingCategory.longTermSteps[0]));
});

test('buildSavedListLanguagePrompt bundles multiple saved organisations and local emergency numbers into one prompt', () => {
  const sydney = RELIEF_SERVICES.find((s) => s.id === 'au-local-sydney-recovery');
  const lismore = RELIEF_SERVICES.find((s) => s.id === 'au-local-lismore-recovery');
  assert.ok(sydney);
  assert.ok(lismore);

  const prompt = buildSavedListLanguagePrompt([sydney, lismore], {
    country: 'Australia',
    city: 'Sydney',
    language: 'English',
    aiPromptsEnabled: true,
  });

  assert.ok(prompt.includes('Emergency (000)'));
  assert.ok(prompt.includes('132 500'));
  assert.ok(prompt.includes(sydney.name));
  assert.ok(prompt.includes(lismore.name));
  assert.ok(prompt.includes(sydney.summary));
  assert.ok(prompt.includes(lismore.url));
});

test('buildUpdateLanguagePrompt targets the user selected language and asks safety questions', () => {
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
    { country: 'Ecuador', city: 'Guayaquil', language: 'Arabic', aiPromptsEnabled: true },
  );

  assert.ok(prompt.includes('Please reply only in Arabic'));
  assert.ok(prompt.includes('https://www.gdacs.org/'));
  assert.ok(prompt.includes('Flood update in Ecuador'));
  assert.ok(prompt.toLowerCase().includes('safety questions'));
});
