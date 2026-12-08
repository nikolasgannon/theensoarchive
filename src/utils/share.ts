import { getEmergencyContacts } from '../data/countries';
import type { EnsoTopic, ReliefCategory, ReliefService, UpdateItem, UserSettings } from '../types';

function formatPlace(settings: UserSettings): string {
  if (settings.city.trim() && settings.country) {
    return `${settings.city.trim()}, ${settings.country}`;
  }
  return settings.country || 'my area';
}

function formatEmergencyNumbersLines(country: string, indent = ''): string[] {
  if (!country || country === 'Global') return [];
  const contacts = getEmergencyContacts(country);
  if (contacts.length === 0) return [];
  return contacts.map((c) => `${indent}- ${c.label}: ${c.number}`);
}

function formatServiceNestedLines(
  service: ReliefService,
  options: { index?: number; indent?: string } = {},
): string[] {
  const indent = options.indent ?? '';
  const detailIndent = `${indent}  `;
  const headingPrefix = typeof options.index === 'number' ? `${options.index + 1}. ` : '';

  const lines = [
    `${indent}${headingPrefix}${service.name}`,
    `${detailIndent}- Organisation: ${service.organisation}`,
    `${detailIndent}- Coverage: ${service.jurisdictionLabel}`,
    `${detailIndent}- Location / area covered: ${service.locationText}`,
    `${detailIndent}- Opening hours: ${service.hours}`,
  ];

  if (service.phone) {
    lines.push(`${detailIndent}- Phone: ${service.phone}`);
  }

  lines.push(
    `${detailIndent}- Official website: ${service.url}`,
    `${detailIndent}- What they help with: ${service.servicesProvidedInline}`,
    `${detailIndent}- Overview: ${service.summary}`,
    `${detailIndent}- Who can use this service: ${service.eligibility.join(' ')}`,
  );

  if (service.accessFeatures.length > 0) {
    lines.push(
      `${detailIndent}- Access notes: ${service.accessFeatures.map((f) => f.label).join(', ')}`,
    );
  }

  return lines;
}

export function buildServiceShareText(service: ReliefService, settings: UserSettings): string {
  const place = formatPlace(settings);
  const emergencyLines = formatEmergencyNumbersLines(settings.country);
  const lines = [
    `${service.name} (${service.organisation})`,
    `Coverage: ${service.jurisdictionLabel}`,
    `Location: ${service.locationText}`,
    `Hours: ${service.hours}`,
  ];
  if (service.phone) {
    lines.push(`Phone: ${service.phone}`);
  }
  lines.push(
    `What they help with: ${service.servicesProvidedInline}`,
    `Overview: ${service.summary}`,
    `Who can use this service: ${service.eligibility.join(' ')}`,
  );
  if (service.accessFeatures.length > 0) {
    lines.push(`Access notes: ${service.accessFeatures.map((f) => f.label).join(', ')}`);
  }
  lines.push(`Official link: ${service.url}`);

  if (emergencyLines.length > 0) {
    lines.push('', `Official emergency numbers for ${settings.country}:`, ...emergencyLines);
  }

  lines.push('', `Shared via The ENSO Archive for ${place}`);
  return lines.join('\n');
}

export function buildSavedListShareText(services: ReliefService[], settings: UserSettings): string {
  const place = formatPlace(settings);
  const emergencyLines = formatEmergencyNumbersLines(settings.country);
  const lines = [`My Saved Weather Relief Services for ${place} (The ENSO Archive)`];

  if (emergencyLines.length > 0) {
    lines.push('', `Official emergency numbers for ${settings.country}:`, ...emergencyLines);
  }

  lines.push('', 'Saved organisations and full details:');
  services.forEach((service, index) => {
    lines.push('', ...formatServiceNestedLines(service, { index }));
  });

  return lines.join('\n');
}

function buildActionPlanPrompt(
  services: ReliefService[],
  settings: UserSettings,
  category?: ReliefCategory | null,
): string {
  const language = settings.language || 'English';
  const place = formatPlace(settings);
  const emergencyLines = formatEmergencyNumbersLines(settings.country, '  ');
  const primaryEmergency =
    settings.country && settings.country !== 'Global'
      ? getEmergencyContacts(settings.country)[0]
      : undefined;

  const emergencyReminder = primaryEmergency
    ? `First remind me clearly to call ${primaryEmergency.label} (${primaryEmergency.number}) right away if anyone is in immediate danger.`
    : 'First remind me clearly to call local emergency services right away if anyone is in immediate danger.';

  const lines = [
    `Please reply only in ${language} using calm, simple, short steps that are easy to read on a phone during a stressful situation.`,
    `I am using The ENSO Archive to plan short-term severe weather support for ${place}. Below are the full details for the organisation${services.length === 1 ? '' : 's'} I selected and local emergency contacts.`,
    '',
    'Please guide me cleanly through these 4 parts:',
    `1. Built-in safety check first: ${emergencyReminder} Then ask me 4 to 5 short, gentle questions about my current situation before building the full plan:`,
    '   - Am I and everyone with me physically safe right now, or facing rising floodwater, fire, structural damage, heat stress, or a medical need?',
    '   - What is my exact street, neighbourhood, or nearest landmark, and what conditions are around me (floods, storm damage, drought, extreme heat, power/water outage, road closures)?',
    '   - Who is with me (children, older relatives, anyone with mobility or medical needs, pets)?',
    '   - How can I travel right now (walking, car, public transport, or unable to leave safely) and how much phone battery or reception do I have?',
    '   - What are my top 1 to 2 urgent short-term goals today?',
    '2. Plan of action for safe travel and access: Once I reply, build a practical, safety-first travel plan to reach the right organisation below — checking safe routes, opening hours, transport or walking feasibility, what to carry, and phone or online alternatives if roads or power are disrupted.',
    '3. Organise my emergency contacts: Create one clean, copy-ready emergency contact card combining the official emergency numbers below, the direct details for each organisation listed below, and blank slots for 2 personal contacts (family, neighbour, or local meeting point) so everything is in one place.',
    '4. Simple step-by-step guide to start contacting the organisations listed: Walk me cleanly, one step at a time, through which organisation to contact first, a short plain script of what to say when I call or message, what documents or photos to have ready, and the next option to try if a line is busy or closed.',
    '',
    '=== NESTED INFORMATION FROM THE ENSO ARCHIVE ===',
    `Location: ${place}`,
    `Preferred language: ${language}`,
  ];

  if (emergencyLines.length > 0) {
    lines.push('', `Official emergency numbers (${settings.country}):`, ...emergencyLines);
  }

  lines.push('', 'Organisations and full details:');
  services.forEach((service, index) => {
    lines.push(...formatServiceNestedLines(service, { index, indent: '  ' }));
    if (index < services.length - 1) {
      lines.push('');
    }
  });

  if (category) {
    lines.push(
      '',
      `Category context (${category.title}):`,
      `  - Immediate steps to consider right now: ${category.shortTermSteps.join(' ')}`,
      `  - Longer-term recovery steps: ${category.longTermSteps.join(' ')}`,
    );
  }

  lines.push(
    '=== END OF NESTED INFORMATION ===',
    '',
    `Start now in ${language} with a brief 2-sentence summary of the organisation${services.length === 1 ? '' : 's'} above, show the immediate emergency number reminder, and ask your short safety and situation questions so we can build my step-by-step plan.`,
  );

  return lines.join('\n');
}

export function buildServiceLanguagePrompt(
  service: ReliefService,
  settings: UserSettings,
  category?: ReliefCategory | null,
): string {
  return buildActionPlanPrompt([service], settings, category);
}

export function buildSavedListLanguagePrompt(
  services: ReliefService[],
  settings: UserSettings,
): string {
  return buildActionPlanPrompt(services, settings);
}

export function buildUpdateShareText(item: UpdateItem): string {
  return [
    item.title,
    `Source: ${item.source} (${item.formattedDate})`,
    item.summary,
    ...item.body.filter((p) => p && p !== item.summary),
    `Official report: ${item.url}`,
  ].join('\n');
}

export function buildUpdateLanguagePrompt(item: UpdateItem, settings: UserSettings): string {
  const language = settings.language || 'English';
  const place = formatPlace(settings);
  const emergencyLines = formatEmergencyNumbersLines(settings.country, '  ');

  const lines = [
    `Please reply only in ${language} using calm, simple, short steps.`,
    `Explain this weather alert or climate update for someone in ${place}. First ask 3 short safety questions about my exact neighbourhood, current conditions, and whether I need to travel or shelter in place, then help me set clear short-term steps for today and the next few days.`,
    '',
    '=== NESTED WEATHER REPORT ===',
    `  - Title: ${item.title}`,
    `  - Source: ${item.source}`,
    `  - Date: ${item.formattedDate}`,
    `  - Official link: ${item.url}`,
    `  - Full details: ${item.body.join(' ')}`,
  ];

  if (emergencyLines.length > 0) {
    lines.push('', `Official emergency numbers (${settings.country}):`, ...emergencyLines);
  }

  lines.push('=== END OF REPORT ===');
  return lines.join('\n');
}

export function buildTopicLanguagePrompt(
  topic: EnsoTopic,
  regionalRiskText: string,
  settings: UserSettings,
): string {
  const language = settings.language || 'English';
  const place = formatPlace(settings);

  const sectionText = topic.sections
    .map((s) => `  ${s.heading}\n    ${s.paragraphs.join(' ')}`)
    .join('\n\n');

  return [
    `Please reply only in ${language} using calm, simple, short steps.`,
    `Translate and explain this El Niño and La Niña guide for someone living in ${place}, then ask me 2 or 3 short questions about my home, neighbourhood, or travel needs so you can help me plan practical short-term and seasonal preparation steps.`,
    '',
    '=== NESTED ENSO GUIDE ===',
    `  - Topic: ${topic.title}`,
    `  - Summary: ${topic.summary}`,
    `  - Local context for ${place}: ${regionalRiskText}`,
    '',
    sectionText,
    '=== END OF GUIDE ===',
  ].join('\n');
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

export async function shareOrCopyLink({
  title,
  text,
  url,
}: {
  title: string;
  text: string;
  url: string;
}): Promise<'shared' | 'copied'> {
  try {
    if (typeof navigator !== 'undefined' && navigator.share) {
      await navigator.share({ title, text, url });
      return 'shared';
    }
  } catch {
    // Fall back to clipboard if user cancels or share API rejects
  }
  await copyTextToClipboard(text);
  return 'copied';
}
