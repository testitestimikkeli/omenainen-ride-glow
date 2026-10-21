import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Phone, X, MapPin, Mail, ChevronDown } from "lucide-react";
import { useState, useEffect, useRef, type ReactNode } from "react";
import { useI18n, type Lang } from "@/lib/i18n";
import logo from "@/assets/logo-dark.png";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const PHONE_STD = "0403501515";
const PHONE_KELA = "0800415750";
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
          className="group glow-primary flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-3 py-3.5 text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.02] sm:text-base"
        >
          <span className="relative grid h-7 w-7 place-items-center rounded-full bg-primary-foreground/10">
            <Phone className="h-3.5 w-3.5" />
            <span className="absolute inset-0 animate-ping rounded-full bg-primary-foreground/30" />
          </span>
          <span className="hidden sm:inline">{t("cta_standard_full")}</span>
          <span className="sm:hidden">040 350 15 15</span>
        </a>
        <KelaMenu
          className="flex-1"
          panelPlacement="up"
          align="right"
          triggerClassName="glow-kela flex w-full items-center justify-center gap-2 rounded-xl bg-kela px-2 py-3.5 text-xs font-bold text-kela-foreground transition-transform hover:scale-[1.02] sm:px-3 sm:text-sm sm:text-base"
        >
          <span className="grid h-7 w-7 place-items-center rounded-full bg-kela-foreground/10 max-sm:hidden">
            <Phone className="h-3.5 w-3.5" />
          </span>
          <span className="hidden sm:inline">{t("cta_kela_full")}</span>
          <span className="sm:hidden">Kela 0800 415 750</span>
        </KelaMenu>
        <a
          href={WA_URL}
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

export function KelaMenu({
  children,
  className = "",
  triggerClassName = "",
  panelPlacement = "down",
  align = "left",
}: {
  children: ReactNode;
  className?: string;
  triggerClassName?: string;
  panelPlacement?: "up" | "down";
  align?: "left" | "right";
}) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [dir, setDir] = useState<"up" | "down">(panelPlacement);
  const [sheet, setSheet] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const rows = (
    <>
      <div className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
        {t("kela_panel_title")}
      </div>
      <a
        href={`tel:${PHONE_KELA}`}
        onClick={() => setOpen(false)}
        className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-kela/10"
      >
        <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {t("kela_region_kymenlaakso")}
        </span>
        <span className="text-sm font-extrabold tracking-tight text-kela">0800 415 750</span>
      </a>
      <div className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5">
        <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {t("kela_region_paijathame")}
        </span>
        <span className="rounded-full bg-kela/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-kela">
          {t("kela_tulossa")}
        </span>
      </div>
    </>
  );

  return (
    <div ref={wrap} className={`relative ${className}`}>
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => {
          const r = wrap.current?.getBoundingClientRect();
          if (r) {
            const below = window.innerHeight - r.bottom;
            const above = r.top;
            setDir(below < 200 && above > below ? "up" : "down");
          }
          setSheet(window.matchMedia("(max-width: 767px)").matches);
          setOpen((v) => !v);
        }}
        className={triggerClassName}
      >
        {children}
        <ChevronDown
          className={`h-4 w-4 shrink-0 opacity-80 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence>
        {open && sheet && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.22, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="fixed inset-x-3 bottom-[86px] z-50 mx-auto max-w-md rounded-2xl border border-white/10 bg-background p-2 shadow-2xl"
            >
              {rows}
            </motion.div>
          </>
        )}
        {open && !sheet && (
          <motion.div
            initial={{ opacity: 0, y: dir === "up" ? 8 : -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: dir === "up" ? 8 : -8, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.21, 0.47, 0.32, 0.98] }}
            className={`absolute z-50 w-72 max-w-[calc(100vw-2rem)] ${
              align === "right" ? "right-0" : "left-0"
            } ${dir === "up" ? "bottom-full mb-2" : "top-full mt-2"}`}
          >
            <div className="rounded-2xl border border-white/10 bg-background p-2 shadow-2xl">
              {rows}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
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
            <a href="tel:0403501515" className="inline-flex items-center gap-2 text-foreground/90 hover:text-primary">
              <Phone className="h-4 w-4 text-primary" /> 040 350 15 15
            </a>
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-foreground/90 hover:text-primary"
            >
              <WhatsAppIcon className="h-4 w-4 text-primary" /> {t("cta_whatsapp")}
            </a>
            <a href="mailto:taksi@omenainen.fi" className="inline-flex items-center gap-2 text-foreground/90 hover:text-primary">
              <Mail className="h-4 w-4 text-primary" /> taksi@omenainen.fi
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
          <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
            <li>{t("contact_billing_op_label")}: Maventa</li>
            <li>{t("contact_billing_op")}: 003711352079</li>
            <li>{t("contact_billing_ovt")}: 003721291126</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-white/5 pt-6 text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} Omenaisen Taksit. {t("footer_rights")}</p>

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
