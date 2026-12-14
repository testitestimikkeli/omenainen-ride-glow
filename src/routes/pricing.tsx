import { createFileRoute } from "@tanstack/react-router";
import { Sun, Moon, Accessibility, PawPrint, Luggage, Clock, Info } from "lucide-react";
import { SiteLayout, Section, FadeIn } from "@/components/SiteLayout";
import { useI18n } from "@/lib/i18n";
import { canonical } from "@/config/site";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Hinnasto — Omenaisen Taksit" },
      {
        name: "description",
        content:
          "Selkeät taksihinnat Kouvolassa, Kotkassa, Haminassa ja Iitissä. Lähtömaksut, kilometri- ja aikahinnat sekä lisämaksut.",
      },
    ],
    links: [canonical("/pricing")],
  }),
  component: PricingPage,
});

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-white/5 py-3 last:border-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="font-mono text-base font-bold text-foreground">{value}</span>
    </div>
  );
}

function PricingPage() {
  const { t } = useI18n();

  const addons = [
    { icon: Accessibility, label: t("addon_wheelchair"), value: "16,30 €" },
    { icon: Accessibility, label: t("addon_stairs"), value: "32,60 €" },
    { icon: Accessibility, label: t("addon_stretcher"), value: "49,20 €" },
    { icon: PawPrint, label: t("addon_animal"), value: "5,20 €" },
    { icon: Luggage, label: t("addon_luggage"), value: "7,80 €" },
    { icon: Clock, label: t("addon_wait"), value: "1,17 €/min" },
  ];

  return (
    <SiteLayout>
      <Section className="!pb-0">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            {t("nav_pricing")}
          </p>
          <h1 className="mt-3 max-w-2xl text-5xl font-extrabold tracking-tight sm:text-6xl">
            {t("pricing_title")}
          </h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">{t("pricing_sub")}</p>
        </FadeIn>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <FadeIn>
            <div className="glass rounded-3xl p-7">
              <div className="mb-5 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-primary">
                  <Sun className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-lg font-bold">Päiväaika</h2>
                  <p className="text-xs text-muted-foreground">Arkisin 07–18</p>
                </div>
              </div>
              <Row label={t("price_base_day")} value="5,20 €" />
              <Row label={t("price_km_day")} value="1,25 €/km" />
              <Row label={t("price_time_day")} value="0,89 €/min" />
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="glass rounded-3xl p-7">
              <div className="mb-5 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-kela/15 text-kela">
                  <Moon className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-lg font-bold">Ilta & Viikonloppu</h2>
                  <p className="text-xs text-muted-foreground">Muulloin</p>
                </div>
              </div>
              <Row label={t("price_base_night")} value="8,30 €" />
              <Row label={t("price_km_night")} value="2,01 €/km" />
              <Row label={t("price_time_night")} value="0,38 €/min" />
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.15}>
          <div className="mt-6 glass rounded-3xl p-7">
            <h2 className="mb-5 text-lg font-bold">{t("price_addons")}</h2>
            <div className="grid gap-2 sm:grid-cols-2">
              {addons.map((a) => (
                <div
                  key={a.label}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 transition-colors hover:bg-white/[0.05]"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary">
                      <a.icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm text-foreground/90">{a.label}</span>
                  </div>
                  <span className="font-mono text-sm font-bold">{a.value}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-primary/20 bg-primary/5 p-5">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <p className="text-sm text-foreground/90">{t("price_fixed")}</p>
          </div>
        </FadeIn>
      </Section>
    </SiteLayout>
  );
}
