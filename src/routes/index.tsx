import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect } from "react";
import {
  Phone,
  Car,
  Accessibility,
  HeartPulse,
  ShieldCheck,
  
  Star,
  Clock,
  ArrowRight,
  CheckCircle2,
  Sun,
  Moon,
} from "lucide-react";
import { SiteLayout, Section, FadeIn, KelaButton, WA_URL } from "@/components/SiteLayout";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useI18n } from "@/lib/i18n";
import { kelaAreas, kelaTel } from "@/config/kela";
import { trackEvent } from "@/lib/analytics";
import { SITE_URL, canonical } from "@/config/site";

const HOME_DESC_FI =
  "Omenaisen Taksit – luotettava taksi Kouvolassa, Kotkassa, Haminassa ja Iitissä 24/7. Tilaa: 040 350 15 15. Kela-taksit ja esteettömät kuljetukset.";
const HOME_DESC_EN =
  "Omenaisen Taksit – reliable 24/7 taxi in Kouvola, Kotka, Hamina and Iitti. Book: +358 40 350 1515. Kela taxis and accessible transport.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Omenaisen Taksit — Taksi Kouvola, Kotka, Hamina & Iitti 24/7" },
      { name: "description", content: HOME_DESC_FI },
      { property: "og:title", content: "Omenaisen Taksit — Taksi Kouvola, Kotka, Hamina & Iitti 24/7" },
      { property: "og:description", content: HOME_DESC_FI },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [canonical("/")],
    // React 19 hydrates meta/link resources before regular head scripts, which
    // makes it compare this JSON-LD script with the first meta tag. This static
    // SEO data belongs in the SSR HTML and does not need a client-side fiber.
    scripts: import.meta.env.SSR
      ? [
          {
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Omenaisen Taksit",
              url: SITE_URL,
              telephone: "+358403501515",
              email: "taksi@omenainen.fi",
              address: { "@type": "PostalAddress", streetAddress: "Puhjontie 17 A 17", addressLocality: "Kouvola", addressCountry: "FI" },
              areaServed: ["Kouvola", "Kotka", "Hamina", "Iitti"].map((name) => ({ "@type": "City", name })),
              openingHours: "Mo-Su 00:00-24:00",
            }),
          },
        ]
      : [],
  }),
  component: HomePage,
});

function HomePage() {
  const { t, lang } = useI18n();
  useEffect(() => {
    document.querySelector('meta[name="description"]')?.setAttribute("content", lang === "en" ? HOME_DESC_EN : HOME_DESC_FI);
  }, [lang]);

  const trust = [
    { icon: ShieldCheck, label: t("trust_strong") },
    { icon: CheckCircle2, label: t("trust_partner") },
    { icon: Star, label: t("trust_letsgo") },
    { icon: Clock, label: t("trust_24h") },
  ];

  const services = [
    {
      icon: Car,
      title: t("srv_standard_title"),
      desc: t("srv_standard_desc"),
      accent: "primary" as const,
    },
    {
      icon: Accessibility,
      title: t("srv_access_title"),
      desc: t("srv_access_desc"),
      accent: "primary" as const,
    },
    {
      icon: HeartPulse,
      title: t("srv_kela_title"),
      desc: t("srv_kela_desc"),
      accent: "kela" as const,
    },
  ];

  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative -mt-24 min-h-[100svh] overflow-hidden">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img
            src="/images/hero-octavia.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl md:hidden"
          />
          <img
            src="/images/hero-octavia.jpg"
            alt="Valkoinen Skoda Octavia -taksi iltahämärässä"
            width={1448}
            height={1086}
            className="absolute inset-x-0 top-1/2 h-[54svh] w-full -translate-y-1/2 object-cover opacity-90 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_82%,transparent)] md:inset-0 md:h-full md:translate-y-0 md:[mask-image:none]"
          />
          <div className="absolute inset-0 bg-background/10" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background max-md:from-background/25 max-md:via-background/45" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/55 via-45% to-transparent to-85% max-md:from-background/85 max-md:via-background/45" />
        </motion.div>

        <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-4 pt-32 pb-24 md:pb-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-3xl"
          >
            <div className="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground">
              <span className="relative grid h-2 w-2 place-items-center">
                <span className="absolute h-2 w-2 animate-ping rounded-full bg-primary" />
                <span className="h-2 w-2 rounded-full bg-primary" />
              </span>
              {t("hero_eyebrow")} · {t("available_now")}
            </div>
            <h1 className="mt-5 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
              {t("hero_title").split(" ").slice(0, -1).join(" ")}{" "}
              <span className="text-gradient-primary">{t("hero_title").split(" ").slice(-1)}</span>
            </h1>
            <p className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg">
              {t("hero_subtitle")}
            </p>

            <div className="mt-8 grid max-w-4xl gap-3 sm:grid-cols-2">
              <a
                href="tel:0403501515"
                onClick={() => trackEvent("click_call", { type: "taxi" })}
                className="glow-primary group order-1 inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-primary px-6 py-4 text-base font-bold text-primary-foreground transition-transform hover:scale-[1.03]"
              >
                <Phone className="h-5 w-5" />
                {t("cta_standard_full")}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
              {kelaAreas.map((a, i) => (
                <KelaButton
                  key={a.id}
                  areaId={a.id}
                  className={`glow-kela inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-kela px-6 py-4 text-base font-bold text-kela-foreground transition-transform hover:scale-[1.03] ${i === 0 ? "order-3 sm:order-2" : "order-4"}`}
                >
                  <Phone className="h-5 w-5" />
                  <span>
                    {t("kela_btn_prefix")} {a.name[lang]}:{" "}
                    <span className="whitespace-nowrap">{a.number}</span>
                  </span>
                </KelaButton>
              ))}
              <a
                href={WA_URL}
                onClick={() => trackEvent("click_whatsapp")}
                target="_blank"
                rel="noopener noreferrer"
                className="glass group order-2 inline-flex w-full items-center justify-center gap-2.5 rounded-2xl px-4 py-4 text-base font-semibold text-foreground transition-colors hover:text-primary sm:order-3"
              >
                <WhatsAppIcon className="h-4 w-4 text-primary" />
                {t("cta_whatsapp")}
                <span className="font-semibold text-foreground/75">040 350 15 15</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TRUST */}
      <Section className="py-12 sm:py-16">
        <FadeIn>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {trust.map((b) => (
              <div
                key={b.label}
                className="glass flex items-center gap-3 rounded-2xl p-4 transition-transform hover:scale-[1.02]"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary">
                  <b.icon className="h-5 w-5" />
                </span>
                <span className="text-xs font-semibold leading-tight sm:text-sm">{b.label}</span>
              </div>
            ))}
          </div>
        </FadeIn>
      </Section>

      {/* SERVICES */}
      <Section>
        <FadeIn>
          <div className="mb-12 flex items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                {t("services_title")}
              </p>
              <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
                {t("services_sub")}
              </h2>
            </div>
            <Link
              to="/fleet"
              className="hidden items-center gap-1 text-sm font-semibold text-primary hover:underline sm:inline-flex"
            >
              {t("nav_fleet")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </FadeIn>

        <div className="grid gap-5 md:grid-cols-3">
          {services.map((s, i) => {
            const isKela = s.accent === "kela";
            return (
              <FadeIn key={s.title} delay={i * 0.1}>
                <div
                  className={`glass group relative h-full overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 ${
                    isKela ? "hover:glow-kela" : "hover:glow-primary"
                  }`}
                >
                  <div
                    className={`mb-5 inline-grid h-14 w-14 place-items-center rounded-2xl ${
                      isKela
                        ? "bg-kela/15 text-kela"
                        : "bg-primary/15 text-primary"
                    }`}
                  >
                    <s.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                  {isKela && (
                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      {kelaAreas.map((a) => (
                        <a
                          key={a.id}
                          href={kelaTel(a.number)}
                          onClick={() => trackEvent("click_call", { type: "kela", area: a.id })}
                          className="inline-flex items-center gap-2 rounded-full bg-kela/15 px-3 py-1.5 text-xs font-bold text-kela transition-colors hover:bg-kela/25"
                        >
                          <Phone className="h-3 w-3" /> {a.name[lang]} · {a.number}
                        </a>
                      ))}
                    </div>
                  )}
                  <div className="pointer-events-none absolute -bottom-12 -right-12 h-40 w-40 rounded-full bg-primary/5 blur-3xl transition-opacity group-hover:opacity-100" />
                </div>
              </FadeIn>
            );
          })}
        </div>
      </Section>

      {/* STATS */}
      <Section className="!py-0">
        <FadeIn>
          <div className="glass relative overflow-hidden rounded-[2rem] p-10 sm:p-14">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-kela/15 blur-3xl" />
            <div className="relative grid gap-10 md:grid-cols-4">
              {[
                { n: "24/7", l: t("trust_24h") },
                { n: "10+", l: "Autoa kalustossa" },
                { n: "2", l: "Toimipistettä" },
              ].map((s) => (
                <div key={s.n}>
                  <div className="text-5xl font-extrabold text-gradient-primary sm:text-6xl">{s.n}</div>
                  <div className="mt-2 text-sm font-medium text-muted-foreground">{s.l}</div>
                </div>
              ))}
              <div className="flex flex-col items-center justify-center md:items-start">
                <div className="p-5">
                  <img src="/badges/avainlippu-nega.png" alt={t("avainlippu_alt")} width={673} height={426} loading="lazy" decoding="async" className="h-16 w-auto md:h-20" />
                </div>
                <div className="text-sm font-medium text-muted-foreground">{t("avainlippu_lupa")}</div>
              </div>
            </div>
          </div>
        </FadeIn>
      </Section>


      {/* PRICING PREVIEW */}
      <Section className="!pb-0">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            {t("nav_pricing")}
          </p>
          <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
            {t("price_preview_title")}
          </h2>
          <p className="mt-3 max-w-xl text-muted-foreground">{t("price_preview_sub")}</p>
        </FadeIn>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {[
            {
              icon: Sun,
              label: t("price_day_label"),
              note: t("price_day_note"),
              kela: false,
              rows: [
                [t("price_base_day"), "5,20 €"],
                [t("price_km_day"), "1,25 €/km"],
                [t("price_time_day"), "0,89 €/min"],
              ],
            },
            {
              icon: Moon,
              label: t("price_night_label"),
              note: t("price_night_note"),
              kela: true,
              rows: [
                [t("price_base_night"), "8,30 €"],
                [t("price_km_night"), "2,01 €/km"],
                [t("price_time_night"), "0,38 €/min"],
              ],
            },
          ].map((c, i) => (
            <FadeIn key={c.label} delay={i * 0.1}>
              <div className="glass h-full rounded-3xl p-7 transition-all hover:-translate-y-1">
                <div className="mb-5 flex items-center gap-3">
                  <span
                    className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${
                      c.kela ? "bg-kela/15 text-kela" : "bg-primary/15 text-primary"
                    }`}
                  >
                    <c.icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="truncate text-lg font-bold">{c.label}</h3>
                    <p className="text-xs text-muted-foreground">{c.note}</p>
                  </div>
                </div>
                {c.rows.map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-4 border-b border-white/5 py-3 last:border-0"
                  >
                    <span className="text-sm text-muted-foreground">{label}</span>
                    <span className="font-mono text-base font-bold">{value}</span>
                  </div>
                ))}
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2}>
          <div className="mt-8 flex justify-center">
            <Link
              to="/pricing"
              className="group inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-6 py-3 text-sm font-bold text-primary transition-all hover:bg-primary/20 hover:glow-primary"
            >
              {t("price_view_all")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </FadeIn>
      </Section>

    </SiteLayout>
  );
}
