import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Phone, X, MapPin, Mail, ChevronDown, Lock } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { KelaInfoProvider, useKelaInfo } from "@/components/KelaInfo";
import { useI18n, type Lang } from "@/lib/i18n";
import logo from "@/assets/logo-dark.png";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { CookieConsentProvider, useCookieConsent } from "@/components/CookieConsent";
import { trackEvent } from "@/lib/analytics";

const PHONE_STD = "0403501515";
export const WA_URL = "https://wa.me/358403501515";

function LangToggle() {
  const { lang, setLang } = useI18n();
  const opts: Lang[] = ["fi", "en"];
  return (
    <div className="glass flex items-center rounded-full p-1 text-xs font-semibold">
      {opts.map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`rounded-full px-3 py-1 transition-colors ${
            lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function Navbar() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const links = [
    { to: "/", label: t("nav_home") },
    { to: "/fleet", label: t("nav_fleet") },
    { to: "/pricing", label: t("nav_pricing") },
    { to: "/contact", label: t("nav_contact") },
  ] as const;

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4">
      <div className="glass mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 sm:px-6">
        <Link to="/" className="group flex items-center gap-2">
          <img
            src={logo}
            alt="Omenaisen Taksit"
            width={1280}
            height={412}
            className="h-11 w-auto"
          />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
              activeProps={{ className: "rounded-full px-4 py-2 text-sm font-semibold text-foreground bg-white/10" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LangToggle />
          <button
            className="grid h-9 w-9 place-items-center rounded-full text-foreground md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass mx-auto mt-2 max-w-6xl rounded-2xl p-3 md:hidden"
          >
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-white/5 hover:text-foreground"
                activeProps={{ className: "block rounded-xl px-4 py-3 text-sm font-semibold text-foreground bg-white/10" }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function StickyCallBar() {
  const { t } = useI18n();
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-3 pb-3 sm:pb-5">
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, type: "spring", stiffness: 120, damping: 20 }}
        className="glass mx-auto flex max-w-3xl items-stretch gap-2 rounded-2xl p-2"
      >
        <a
          href={`tel:${PHONE_STD}`}
          onClick={() => trackEvent("click_call", { type: "taxi" })}
          className="group glow-primary flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-3 py-3.5 text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.02] sm:text-base"
        >
          <span className="relative grid h-7 w-7 place-items-center rounded-full bg-primary-foreground/10">
            <Phone className="h-3.5 w-3.5" />
            <span className="absolute inset-0 animate-ping rounded-full bg-primary-foreground/30" />
          </span>
          <span className="hidden sm:inline">{t("cta_standard_full")}</span>
          <span className="sm:hidden">040 350 15 15</span>
        </a>
        <KelaButton
          className="glow-kela flex flex-1 items-center justify-center gap-2 rounded-xl bg-kela px-2 py-3.5 text-xs font-bold text-kela-foreground transition-transform hover:scale-[1.02] sm:px-3 sm:text-base"
        >
          <span className="grid h-7 w-7 place-items-center rounded-full bg-kela-foreground/10 max-sm:hidden">
            <Phone className="h-3.5 w-3.5" />
          </span>
          <span>{t("kela_btn_prefix")}</span>
        </KelaButton>
        <a
          href={WA_URL}
          onClick={() => trackEvent("click_whatsapp")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("cta_whatsapp")}
          className="grid w-12 shrink-0 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary transition-colors hover:bg-primary/20"
        >
          <WhatsAppIcon className="h-5 w-5" />
        </a>
      </motion.div>
    </div>
  );
}

export function KelaButton({
  children,
  areaId,
  className = "",
}: {
  children: ReactNode;
  areaId?: string;
  className?: string;
}) {
  const { openKela } = useKelaInfo();
  return (
    <button type="button" aria-haspopup="dialog" onClick={() => openKela(areaId)} className={className}>
      {children}
      <ChevronDown className="h-4 w-4 shrink-0 opacity-80" />
    </button>
  );
}

export const TURVA_URL = "https://www.turvaposti.fi/viesti/taksi.omenainen@outlook.com";
export const TURVA_STRONG_URL = "https://www.turvaposti.fi/vahvatunnistaminen/taksi.omenainen@outlook.com";

const COPYRIGHT_YEAR = 2026;

function Footer() {
  const { t } = useI18n();
  // Fixed first render so server and browser HTML match; the real year is read after mount.
  const [year, setYear] = useState(COPYRIGHT_YEAR);
  useEffect(() => setYear(new Date().getFullYear()), []);
  const { openSettings } = useCookieConsent();
  return (
    <footer className="relative mt-16 border-t border-white/5 px-4 pb-32 pt-12">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[minmax(0,380px)_minmax(0,190px)_minmax(0,290px)] md:justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <img
              src={logo}
              alt="Omenaisen Taksit"
              width={1280}
              height={412}
              className="h-14 w-auto"
            />
          </div>
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">{t("footer_tag")}</p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <a href="tel:0403501515" onClick={() => trackEvent("click_call", { type: "taxi" })} className="inline-flex items-center gap-2 text-foreground/90 hover:text-primary">
              <Phone className="h-4 w-4 text-primary" /> 040 350 15 15
            </a>
            <a
              href={WA_URL}
              onClick={() => trackEvent("click_whatsapp")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-foreground/90 hover:text-primary"
            >
              <WhatsAppIcon className="h-4 w-4 text-primary" /> {t("cta_whatsapp")}
            </a>
            <a href="mailto:taksi@omenainen.fi" className="inline-flex items-center gap-2 text-foreground/90 hover:text-primary">
              <Mail className="h-4 w-4 text-primary" /> taksi@omenainen.fi
            </a>
            <a
              href={TURVA_URL}
              onClick={() => trackEvent("click_turvaposti")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-foreground/90 hover:text-primary"
            >
              <Lock className="h-4 w-4 text-primary" /> {t("turva_title")}
            </a>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-foreground">{t("contact_kouvola")} & {t("contact_kotka")}</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 text-primary" />
              <span>
                <span className="font-semibold text-foreground/90">{t("contact_kouvola")} · {t("contact_office")}</span>
                <br />
                Puhjontie 17 A 17
              </span>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 text-primary" />
              <span>
                <span className="font-semibold text-foreground/90">{t("contact_kotka")} · {t("contact_depot")}</span>
                <br />
                Takojantie 23
              </span>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-foreground">{t("contact_billing")}</h4>
          <div className="mt-3 flex items-start gap-4">
            <ul className="min-w-0 space-y-1.5 text-xs text-muted-foreground">
              <li>{t("contact_billing_op_label")}: Maventa</li>
              <li>{t("contact_billing_op")}: 003711352079</li>
              <li>{t("contact_billing_ovt")}: 003721291126</li>
            </ul>
            <div className="shrink-0 p-[14px] -mt-[14px]">
              <img src="/badges/avainlippu-nega.png" alt={t("avainlippu_alt")} width={673} height={426} loading="lazy" decoding="async" className="h-14 w-auto" />
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-white/5 pt-6 text-xs text-muted-foreground">
        <p>© {year} Omenaisen Taksit. {t("footer_rights")}</p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link to="/tietosuoja" className="transition-colors hover:text-primary">
            {t("privacy_link")}
          </Link>
          <button type="button" onClick={openSettings} className="transition-colors hover:text-primary">
            {t("consent_label")}
          </button>
        </div>
      </div>
      <p className="mx-auto mt-5 max-w-6xl text-center text-xs tracking-wide text-muted-foreground/80">
        Powered by{" "}
        <a
          href="https://michelmedia.fi/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-foreground/85 underline decoration-primary/30 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary/70"
        >
          MichelMedia
        </a>
      </p>
    </footer>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <KelaInfoProvider>
      <CookieConsentProvider>
        <div className="relative min-h-screen overflow-x-hidden">
          <Navbar />
          <main className="pt-24">{children}</main>
          <Footer />
          <StickyCallBar />
        </div>
      </CookieConsentProvider>
    </KelaInfoProvider>
  );
}

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`mx-auto max-w-6xl px-4 py-16 sm:py-24 ${className}`}>
      {children}
    </section>
  );
}

export function FadeIn({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
}
