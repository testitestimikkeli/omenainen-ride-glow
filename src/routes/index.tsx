import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Phone,
  Car,
  Accessibility,
  HeartPulse,
  ShieldCheck,
  Award,
  Star,
  Clock,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { SiteLayout, Section, FadeIn } from "@/components/SiteLayout";
import { useI18n } from "@/lib/i18n";
import heroImg from "@/assets/hero-car.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Omenaisen Taksit — Taksi Kotka & Kouvola 24/7" },
      {
        name: "description",
        content:
          "Tilaa luotettava taksi Kymenlaaksossa. Premium-kalusto, esteettömät kuljetukset ja Kela-taksit. Soita 040 350 15 15.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { t } = useI18n();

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
            src={heroImg}
            alt="Musta Volvo S90 taksi Kymenlaaksossa yöllä"
            width={1920}
            height={1280}
            className="h-full w-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/20 to-transparent" />
        </motion.div>

        <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-4 pt-32">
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

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="tel:0403501515"
                className="glow-primary group inline-flex items-center justify-center gap-3 rounded-2xl bg-primary px-6 py-4 text-base font-bold text-primary-foreground transition-transform hover:scale-[1.03]"
              >
                <Phone className="h-5 w-5" />
                {t("cta_standard_full")}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="tel:0800415750"
                className="glow-kela group inline-flex items-center justify-center gap-3 rounded-2xl bg-kela px-6 py-4 text-base font-bold text-kela-foreground transition-transform hover:scale-[1.03]"
              >
                <Phone className="h-5 w-5" />
                {t("cta_kela_full")}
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
                    <a
                      href="tel:0800415750"
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-kela/15 px-3 py-1.5 text-xs font-bold text-kela hover:bg-kela/25"
                    >
                      <Phone className="h-3 w-3" /> 0800 415 750
                    </a>
                  )}
                  <div className="pointer-events-none absolute -bottom-12 -right-12 h-40 w-40 rounded-full bg-primary/5 blur-3xl transition-opacity group-hover:opacity-100" />
                </div>
              </FadeIn>
            );
          })}
        </div>
      </Section>

      {/* STATS */}
      <Section>
        <FadeIn>
          <div className="glass relative overflow-hidden rounded-[2rem] p-10 sm:p-14">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-kela/15 blur-3xl" />
            <div className="relative grid gap-10 md:grid-cols-3">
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
            </div>
          </div>
        </FadeIn>
      </Section>

      {/* AWARDS */}
      <Section>
        <FadeIn>
          <div className="grid gap-6 rounded-3xl md:grid-cols-2">
            <div className="glass flex items-center gap-5 rounded-3xl p-6">
              <Award className="h-12 w-12 text-primary" />
              <div>
                <div className="text-lg font-bold">Suomen Vahvimmat — Hopea 2025</div>
                <p className="text-sm text-muted-foreground">
                  Tunnustus vakaasta taloudesta ja luotettavasta liiketoiminnasta.
                </p>
              </div>
            </div>
            <div className="glass flex items-center gap-5 rounded-3xl p-6">
              <ShieldCheck className="h-12 w-12 text-primary" />
              <div>
                <div className="text-lg font-bold">Luotettava Kumppani 2.0</div>
                <p className="text-sm text-muted-foreground">
                  Tilaajavastuun mukainen, vastuullinen taksiyrittäjä.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </Section>
    </SiteLayout>
  );
}
