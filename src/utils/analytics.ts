export const PRODUCTION_HOST = 'ensoarchive.info';

export function isProductionTrackingHost(hostname: string): boolean {
  const normalized = hostname.trim().toLowerCase();
  return normalized === PRODUCTION_HOST || normalized.endsWith(`.${PRODUCTION_HOST}`);
}

export interface AnalyticsEnv {
  PROD?: boolean;
  PUBLIC_GA4_ID?: string;
  PUBLIC_CLARITY_ID?: string;
  PUBLIC_UMAMI_URL?: string;
  PUBLIC_UMAMI_WEBSITE_ID?: string;
  PUBLIC_BING_SITE_AUTH?: string;
}

export function hasConfiguredTrackers(env: AnalyticsEnv): boolean {
  if (!env.PROD) return false;
  return Boolean(
    env.PUBLIC_GA4_ID?.trim() ||
      env.PUBLIC_CLARITY_ID?.trim() ||
      (env.PUBLIC_UMAMI_URL?.trim() && env.PUBLIC_UMAMI_WEBSITE_ID?.trim()),
  );
}
