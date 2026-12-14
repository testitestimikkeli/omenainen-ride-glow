import { Link } from "@tanstack/react-router";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useI18n } from "@/lib/i18n";
import { isAnalyticsLoaded, loadAnalytics, readConsent, revokeAnalytics, writeConsent } from "@/lib/analytics";

const Ctx = createContext<{ openSettings: () => void } | null>(null);

export function useCookieConsent() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCookieConsent must be used within CookieConsentProvider");
  return c;
}

const btn =
  "rounded-xl border border-primary/40 bg-primary/10 px-3 py-2.5 text-xs font-bold text-primary transition-colors hover:bg-primary/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const c = readConsent();
    if (!c) setOpen(true);
    else if (c.analytics) loadAnalytics();
  }, []);

  const choose = (analytics: boolean) => {
    const had = readConsent()?.analytics === true || isAnalyticsLoaded();
    writeConsent(analytics);
    setOpen(false);
    if (analytics) loadAnalytics();
    else if (had) revokeAnalytics();
  };

  return (
    <Ctx.Provider value={{ openSettings: () => setOpen(true) }}>
      {children}
      {open && (
        <div
          role="region"
          aria-label={t("consent_label")}
          className="glass fixed inset-x-3 bottom-24 z-40 rounded-2xl p-3.5 sm:bottom-28 md:inset-x-auto md:left-4 md:w-[24rem] md:p-4"
        >
          <p className="text-xs leading-relaxed text-muted-foreground">
            {t("consent_text")}{" "}
            <Link to="/tietosuoja" className="font-semibold text-primary underline underline-offset-2 hover:text-primary/80">
              {t("privacy_link")}
            </Link>
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button type="button" onClick={() => choose(true)} className={btn}>
              {t("consent_accept")}
            </button>
            <button type="button" onClick={() => choose(false)} className={btn}>
              {t("consent_essential")}
            </button>
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}
