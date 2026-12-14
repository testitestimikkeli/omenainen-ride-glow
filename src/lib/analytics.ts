import { CONSENT_STORAGE_KEY, CONSENT_VERSION, GA_MEASUREMENT_ID } from "../config/analytics";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

export type Consent = { analytics: boolean; version: number; timestamp: string };

let loaded = false;

export function readConsent(): Consent | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const c = JSON.parse(raw) as Partial<Consent>;
    if (c.version !== CONSENT_VERSION || typeof c.analytics !== "boolean") return null;
    return { analytics: c.analytics, version: c.version, timestamp: String(c.timestamp ?? "") };
  } catch {
    return null;
  }
}

export function writeConsent(analytics: boolean) {
  try {
    const c: Consent = { analytics, version: CONSENT_VERSION, timestamp: new Date().toISOString() };
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(c));
  } catch {
    // storage unavailable: the choice holds for this page view only
  }
}

/** Loads GA4, only when the visitor has accepted analytics, and only once. */
export function loadAnalytics() {
  if (loaded || typeof window === "undefined") return;
  if (readConsent()?.analytics !== true) return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID);
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(s);
}

export function isAnalyticsLoaded() {
  return loaded;
}

export function trackEvent(name: string, params?: Record<string, string>) {
  if (!loaded) return;
  window.gtag("event", name, params ?? {});
}

/** Removes the GA cookies and reloads so the already loaded GA script stops running. */
export function revokeAnalytics() {
  const names = document.cookie
    .split(";")
    .map((c) => (c.split("=")[0] ?? "").trim())
    .filter((n) => n === "_ga" || n.startsWith("_ga_"));
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, ".omenainen.fi"];
  for (const n of names) {
    for (const d of domains) {
      document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ""}`;
    }
  }
  window.location.reload();
}
