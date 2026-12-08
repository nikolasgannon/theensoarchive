declare global {
  interface Window {
    dataLayer?: unknown[][];
    gtag?: (...args: unknown[]) => void;
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[][] };
    umami?: {
      track?: (eventName: string, data?: Record<string, string | number | boolean>) => void;
    };
  }
}

const DEFAULT_SITE_URL = 'https://ensoarchive.info';
let initialized = false;

export function resolveLiveHost(siteUrl?: string): string {
  const candidate = (siteUrl || DEFAULT_SITE_URL).trim();
  try {
    return new URL(candidate).hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return 'ensoarchive.info';
  }
}

export function isLiveAnalyticsHost(hostname: string, liveHost: string): boolean {
  const host = hostname.trim().toLowerCase();
  const target = liveHost.trim().toLowerCase().replace(/^www\./, '');
  if (!host || !target) return false;
  return host === target || host.endsWith(`.${target}`);
}

function appendScript(attrs: Record<string, string | boolean>) {
  const script = document.createElement('script');
  for (const [key, value] of Object.entries(attrs)) {
    if (typeof value === 'boolean') {
      if (value) script.setAttribute(key, '');
    } else {
      script.setAttribute(key, value);
    }
  }
  document.head.appendChild(script);
}

export function initAnalytics(): void {
  if (initialized || typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }
  initialized = true;

  const env = import.meta.env;
  const bingAuth = (env.VITE_BING_SITE_AUTH ?? '').trim();
  if (bingAuth && !document.querySelector('meta[name="msvalidate.01"]')) {
    const meta = document.createElement('meta');
    meta.name = 'msvalidate.01';
    meta.content = bingAuth;
    document.head.appendChild(meta);
  }

  const liveHost = resolveLiveHost(env.VITE_SITE_URL);
  if (!env.PROD || !isLiveAnalyticsHost(window.location.hostname, liveHost)) {
    return;
  }

  const ga4Id = (env.VITE_GA4_ID ?? '').trim();
  if (ga4Id) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    appendScript({
      async: true,
      src: `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`,
    });
    window.gtag('js', new Date());
    window.gtag('config', ga4Id);
  }

  const clarityId = (env.VITE_CLARITY_ID ?? '').trim();
  if (clarityId) {
    window.clarity =
      window.clarity ||
      function clarity(...args: unknown[]) {
        (window.clarity!.q = window.clarity!.q || []).push(args);
      };
    appendScript({
      async: true,
      src: `https://www.clarity.ms/tag/${encodeURIComponent(clarityId)}`,
    });
  }

  const umamiUrl = (env.VITE_UMAMI_URL ?? '').trim();
  const umamiWebsiteId = (env.VITE_UMAMI_WEBSITE_ID ?? '').trim();
  if (umamiUrl && umamiWebsiteId) {
    appendScript({
      defer: true,
      src: umamiUrl,
      'data-website-id': umamiWebsiteId,
    });
  }
}

export function trackEvent(
  name: string,
  params?: Record<string, string | number | boolean>,
): void {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', name, params ?? {});
  }
  if (typeof window.umami?.track === 'function') {
    window.umami.track(name, params);
  }
}
