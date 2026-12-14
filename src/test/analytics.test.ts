import { beforeEach, describe, expect, it, vi } from "vitest";
import { CONSENT_STORAGE_KEY, CONSENT_VERSION } from "../config/analytics";

function setup(stored?: object) {
  const store = new Map<string, string>();
  if (stored) store.set(CONSENT_STORAGE_KEY, JSON.stringify(stored));
  const appended: { src?: string }[] = [];
  const win: Record<string, unknown> = {
    localStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) },
  };
  vi.stubGlobal("window", win);
  vi.stubGlobal("document", { createElement: () => ({}), head: { appendChild: (s: { src?: string }) => appended.push(s) } });
  return { appended, win };
}

describe("analytics consent", () => {
  beforeEach(() => vi.resetModules());

  it("does not load GA without a stored choice", async () => {
    const { appended, win } = setup();
    const a = await import("../lib/analytics");
    a.loadAnalytics();
    a.trackEvent("click_call", { type: "taxi" });
    expect(appended).toHaveLength(0);
    expect(win["dataLayer"]).toBeUndefined();
  });

  it("does not load GA after 'essential only'", async () => {
    const { appended } = setup({ analytics: false, version: CONSENT_VERSION, timestamp: "x" });
    (await import("../lib/analytics")).loadAnalytics();
    expect(appended).toHaveLength(0);
  });

  it("asks again when the consent version changes", async () => {
    const { appended } = setup({ analytics: true, version: CONSENT_VERSION + 1, timestamp: "x" });
    const a = await import("../lib/analytics");
    expect(a.readConsent()).toBeNull();
    a.loadAnalytics();
    expect(appended).toHaveLength(0);
  });

  it("loads GA once after acceptance and then tracks events", async () => {
    const { appended, win } = setup({ analytics: true, version: CONSENT_VERSION, timestamp: "x" });
    const a = await import("../lib/analytics");
    a.loadAnalytics();
    a.loadAnalytics();
    expect(appended).toHaveLength(1);
    expect(appended[0]?.src).toContain("googletagmanager.com/gtag/js?id=G-4JHFF2QJVP");
    a.trackEvent("click_call", { type: "taxi" });
    expect((win["dataLayer"] as unknown[]).length).toBe(3);
  });
});
