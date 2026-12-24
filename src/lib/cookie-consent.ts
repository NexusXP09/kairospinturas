export const CONSENT_KEY = "kairos-cookie-consent";
export type CookieConsent = { necessary: true; statistics: boolean; marketing: boolean };
export function makeConsent(statistics: boolean, marketing: boolean): CookieConsent {
  return { necessary: true, statistics, marketing };
}
export function parseConsent(value: string | null): CookieConsent | null {
  if (!value) return null;
  try {
    const parsed: unknown = JSON.parse(value);
    if (typeof parsed !== "object" || parsed === null) return null;
    if (!("necessary" in parsed) || parsed.necessary !== true || !("statistics" in parsed) || typeof parsed.statistics !== "boolean" || !("marketing" in parsed) || typeof parsed.marketing !== "boolean") return null;
    return makeConsent(parsed.statistics, parsed.marketing);
  } catch { return null; }
}