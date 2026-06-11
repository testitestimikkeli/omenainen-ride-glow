import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Apple, Lock, Menu, Phone, X, MapPin, Mail } from "lucide-react";
import { useState, type ReactNode } from "react";
import { useI18n, type Lang } from "@/lib/i18n";

const PHONE_STD = "0403501515";
const PHONE_KELA = "0800415750";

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
          <span className="grid h-8 w-8 place-items-center rounded-full bg-primary/15 text-primary transition-transform group-hover:rotate-12">
            <Apple className="h-4 w-4" strokeWidth={2.5} />
          </span>
          <span className="text-base font-bold tracking-tight">
            <span className="text-primary">Omenaisen</span> Taksit
          </span>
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
          <Link
            to="/contact"
            className="hidden h-9 w-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground md:grid"
            title={t("intranet")}
          >
            <Lock className="h-4 w-4" />
          </Link>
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
          className="group glow-primary flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-3 py-3.5 text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.02] sm:text-base"
        >
          <span className="relative grid h-7 w-7 place-items-center rounded-full bg-primary-foreground/10">
            <Phone className="h-3.5 w-3.5" />
            <span className="absolute inset-0 animate-ping rounded-full bg-primary-foreground/30" />
          </span>
          <span className="hidden sm:inline">{t("cta_standard_full")}</span>
          <span className="sm:hidden">040 350 15 15</span>
        </a>
        <a
          href={`tel:${PHONE_KELA}`}
          className="group glow-kela flex flex-1 items-center justify-center gap-2 rounded-xl bg-kela px-3 py-3.5 text-sm font-bold text-kela-foreground transition-transform hover:scale-[1.02] sm:text-base"
        >
          <span className="grid h-7 w-7 place-items-center rounded-full bg-kela-foreground/10">
            <Phone className="h-3.5 w-3.5" />
          </span>
          <span className="hidden sm:inline">{t("cta_kela_full")}</span>
          <span className="sm:hidden">Kela · 0800 415 750</span>
        </a>
      </motion.div>
    </div>
  );
}

function Footer() {
  const { t } = useI18n();
  return (
    <footer className="relative mt-24 border-t border-white/5 px-4 pb-32 pt-16">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-primary/15 text-primary">
              <Apple className="h-4 w-4" strokeWidth={2.5} />
            </span>
            <span className="text-lg font-bold">
              <span className="text-primary">Omenaisen</span> Taksit
            </span>
          </div>
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">{t("footer_tag")}</p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <a href="tel:0403501515" className="inline-flex items-center gap-2 text-foreground/90 hover:text-primary">
              <Phone className="h-4 w-4 text-primary" /> 040 350 15 15
            </a>
            <a href="mailto:kyyti@taksi.omenainen.fi" className="inline-flex items-center gap-2 text-foreground/90 hover:text-primary">
              <Mail className="h-4 w-4 text-primary" /> kyyti@taksi.omenainen.fi
            </a>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-foreground">{t("contact_kotka")} & {t("contact_kouvola")}</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 text-primary" /> Takojantie 23, Kotka</li>
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 text-primary" /> Puhjontie 17 A 17, Kouvola</li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-foreground">{t("contact_billing")}</h4>
          <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
            <li>{t("contact_billing_op_label")}: Maventa</li>
            <li>{t("contact_billing_op")}: 003711352079</li>
            <li>{t("contact_billing_ovt")}: 003721291126</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-white/5 pt-6 text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} Omenaisen Taksit. {t("footer_rights")}</p>
        <a href="#" className="inline-flex items-center gap-1.5 opacity-60 hover:text-primary hover:opacity-100">
          <Lock className="h-3 w-3" /> {t("intranet")}
        </a>
      </div>
    </footer>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Navbar />
      <main className="pt-24">{children}</main>
      <Footer />
      <StickyCallBar />
    </div>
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
