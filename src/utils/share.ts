import type { EnsoTopic, ReliefCategory, ReliefService, UpdateItem, UserSettings } from '../types';

export function buildServiceShareText(service: ReliefService, settings: UserSettings): string {
  const lines = [
    `${service.name} (${service.organisation})`,
    `Location: ${service.locationText}`,
    `Hours: ${service.hours}`,
  ];
  if (service.phone) {
    lines.push(`Phone: ${service.phone}`);
  }
  lines.push(`What they help with: ${service.servicesProvidedInline}`);
  lines.push(`Overview: ${service.summary}`);
  lines.push(`Who can use this service: ${service.eligibility.join(' ')}`);
  lines.push(`Official link: ${service.url}`);
  if (settings.city || settings.country) {
    const place = settings.city ? `${settings.city}, ${settings.country}` : settings.country;
    lines.push(`Shared via The ENSO Archive for ${place}`);
  }
  return lines.join('\n');
}

export function buildServiceLanguagePrompt(
  service: ReliefService,
  settings: UserSettings,
  category?: ReliefCategory | null,
): string {
  const language = settings.language || 'English';
  const place = settings.city
    ? `${settings.city}, ${settings.country}`
    : settings.country || 'my area';

  const lines = [
    `Please reply only in ${language} using calm, clear, everyday language.`,
    `I found the official weather relief service below on The ENSO Archive for ${place}. Please help me use it step by step.`,
    '',
    'How to help me:',
    `1. Translate and explain the service details and the official website (${service.url}) in ${language}.`,
    '2. Help me navigate how to use this service, including what to say when I call, how to get through the website or forms, and what documents or photos to have ready.',
    '3. Help me with practical directions to reach this service or safe alternatives by phone or online if roads, power, or transport are disrupted.',
    '4. Before giving a full plan, ask me 3 to 5 short, gentle questions to fill in the blanks about my exact experience right now (such as my exact neighbourhood, whether I am currently safe, who is with me, whether I am dealing with flooding, drought, heat, power loss, or damage, and what I need most urgently today versus over the next few weeks).',
    '5. Once I reply with my answers, tailor clear step-by-step instructions for my exact situation and help me draft any message or application if needed.',
    '',
    '--- Service information & official link ---',
    `Service: ${service.name}`,
    `Organisation: ${service.organisation}`,
    `Official website: ${service.url}`,
    `Area covered: ${service.locationText}`,
    `Hours: ${service.hours}`,
  ];

  if (service.phone) {
    lines.push(`Phone number: ${service.phone}`);
  }

  lines.push(
    `What they help with: ${service.servicesProvidedInline}`,
    `Overview: ${service.summary}`,
    `Who can use this service: ${service.eligibility.join(' ')}`,
  );

  if (service.accessFeatures.length > 0) {
    lines.push(`Access notes: ${service.accessFeatures.map((f) => f.label).join(', ')}`);
  }

  if (category) {
    lines.push(
      `Category: ${category.title}`,
      `Immediate steps to consider right now: ${category.shortTermSteps.join(' ')}`,
      `Longer-term recovery steps: ${category.longTermSteps.join(' ')}`,
    );
  }

  lines.push(
    '',
    `Start now in ${language} with a brief 2-sentence summary of this service, then ask your short questions so I can share my exact situation.`,
  );

  return lines.join('\n');
}

export function buildUpdateShareText(item: UpdateItem): string {
  return [
    item.title,
    `Source: ${item.source} (${item.formattedDate})`,
    item.summary,
    `Official report: ${item.url}`,
  ].join('\n');
}

export function buildUpdateLanguagePrompt(item: UpdateItem, settings: UserSettings): string {
  const language = settings.language || 'English';
  const place = settings.city
    ? `${settings.city}, ${settings.country}`
    : settings.country || 'my area';

  return [
    `Please reply only in ${language} using calm, clear, everyday language.`,
    `Translate and explain this weather alert or climate update for someone in ${place}, then ask me 3 short questions about my exact location and situation so you can help me decide what to prepare right now and over the coming days.`,
    '',
    `Title: ${item.title}`,
    `Source: ${item.source}`,
    `Date: ${item.formattedDate}`,
    `Official link: ${item.url}`,
    `Details: ${item.body.join(' ')}`,
  ].join('\n');
}

export function buildTopicLanguagePrompt(
  topic: EnsoTopic,
  regionalRiskText: string,
  settings: UserSettings,
): string {
  const language = settings.language || 'English';
  const place = settings.city
    ? `${settings.city}, ${settings.country}`
    : settings.country || 'my area';

  const sectionText = topic.sections
    .map((s) => `${s.heading}\n${s.paragraphs.join(' ')}`)
    .join('\n\n');

  return [
    `Please reply only in ${language} using calm, clear, everyday language.`,
    `Translate and explain this El Niño and La Niña guide for someone living in ${place}, then ask me 2 or 3 short questions about my home, neighbourhood, or work so you can tailor practical short-term and longer-term preparation tips for me.`,
    '',
    `Topic: ${topic.title}`,
    `Summary: ${topic.summary}`,
    `Local context for ${place}: ${regionalRiskText}`,
    '',
    sectionText,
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
