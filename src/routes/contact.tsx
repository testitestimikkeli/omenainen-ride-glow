import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, FileText, Lock, ShieldCheck, ArrowRight } from "lucide-react";
import { kelaAreas, kelaTel } from "@/config/kela";
import { useKelaInfo } from "@/components/KelaInfo";
import { SiteLayout, Section, FadeIn, WA_URL, TURVA_URL, TURVA_STRONG_URL } from "@/components/SiteLayout";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useI18n } from "@/lib/i18n";
import { trackEvent } from "@/lib/analytics";
import { canonical } from "@/config/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Yhteystiedot — Omenaisen Taksit" },
      {
        name: "description",
        content:
          "Soita 040 350 15 15 tai tilaa Kela-taksi. Palvelemme Kouvolassa, Kotkassa, Haminassa ja Iitissä — toimisto Kouvolassa, varikko Kotkassa.",
      },
    ],
    links: [canonical("/contact")],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      <ContactContent />
    </SiteLayout>
  );
}

function KelaInfoLink() {
  const { t } = useI18n();
  const { openKela } = useKelaInfo();
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => openKela()}
      className="mt-5 inline-flex items-center gap-1.5 text-left text-sm font-semibold text-kela transition-colors hover:text-kela/80"
    >
      {t("kela_contact_link")} <ArrowRight className="h-4 w-4" />
    </button>
  );
}

function ContactContent() {
  const { t, lang } = useI18n();
  return (
    <>
      <Section className="!pb-0">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            {t("nav_contact")}
          </p>
          <h1 className="mt-3 max-w-2xl text-5xl font-extrabold tracking-tight sm:text-6xl">
            {t("contact_title")}
          </h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">{t("contact_sub")}</p>
        </FadeIn>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <FadeIn>
            <div className="glass group flex h-full flex-col rounded-3xl p-7 transition-all hover:-translate-y-1 hover:glow-primary">
              <span className="inline-grid h-12 w-12 place-items-center rounded-xl bg-primary/15 text-primary">
                <Phone className="h-6 w-6" />
              </span>
              <div className="mt-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Tilaa taksi
              </div>
              <a href="tel:0403501515" onClick={() => trackEvent("click_call", { type: "taxi" })} className="mt-1 block">
                <div className="text-3xl font-extrabold tracking-tight text-foreground transition-colors hover:text-primary">
                  040 350 15 15
                </div>
              </a>
              <a
                href={WA_URL}
                onClick={() => trackEvent("click_whatsapp")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 border-t border-white/5 pt-4 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
              >
                <WhatsAppIcon className="h-4 w-4" />
                {t("cta_whatsapp")}
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.05}>
            <div className="glass group flex h-full flex-col rounded-3xl p-7 transition-all hover:-translate-y-1 hover:glow-kela">
              <span className="inline-grid h-12 w-12 place-items-center rounded-xl bg-kela/15 text-kela">
                <Phone className="h-6 w-6" />
              </span>
              <div className="mt-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {t("contact_kela_title")}
              </div>
              <div className="mt-2 divide-y divide-white/5">
                {kelaAreas.map((a) => (
                  <div key={a.id} className="py-3 first:pt-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                      <span className="text-xs font-semibold uppercase tracking-widest text-kela">{a.name[lang]}</span>
                      <a href={kelaTel(a.number)} onClick={() => trackEvent("click_call", { type: "kela", area: a.id })} className="text-2xl font-extrabold tracking-tight text-foreground transition-colors hover:text-kela">
                        {a.number}
                      </a>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{a.desc[lang]}</p>
                  </div>
                ))}
              </div>
              <KelaInfoLink />
            </div>
          </FadeIn>

          <div className="flex flex-col gap-5">
          <FadeIn delay={0.1}>
            <a
              href="mailto:taksi@omenainen.fi"
              className="glass group flex items-center gap-4 rounded-3xl p-7 transition-all hover:-translate-y-1"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/15 text-primary">
                <Mail className="h-6 w-6" />
              </span>
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {t("contact_email")}
                </div>
                <div className="mt-1 text-lg font-bold">taksi@omenainen.fi</div>
              </div>
            </a>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="glass rounded-3xl p-7">
              <span className="inline-grid h-12 w-12 place-items-center rounded-xl bg-primary/15 text-primary">
                <MapPin className="h-6 w-6" />
              </span>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    {t("contact_kouvola")} · {t("contact_office")}
                  </div>
                  <div className="mt-1 font-semibold">Puhjontie 17 A 17</div>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    {t("contact_kotka")} · {t("contact_depot")}
                  </div>
                  <div className="mt-1 font-semibold">Takojantie 23</div>
                </div>
              </div>
            </div>
          </FadeIn>
          </div>
          <FadeIn delay={0.12}>
            <div className="glass flex h-full flex-col rounded-3xl p-7">
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary">
                  <Lock className="h-6 w-6" />
                </span>
                <h2 className="text-lg font-bold">{t("turva_title")}</h2>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{t("turva_text")}</p>
              <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <a
                  href={TURVA_URL}
                  onClick={() => trackEvent("click_turvaposti")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.02]"
                >
                  <Lock className="h-4 w-4" /> {t("turva_send")}
                </a>
                <a
                  href={TURVA_STRONG_URL}
                  onClick={() => trackEvent("click_turvaposti")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm font-bold text-primary transition-colors hover:bg-primary/20"
                >
                  <ShieldCheck className="h-4 w-4" /> {t("turva_strong")}
                </a>
              </div>
            </div>
          </FadeIn>

        </div>

        <FadeIn delay={0.2}>
          <div className="glass mt-6 rounded-3xl p-7">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-primary">
                <FileText className="h-5 w-5" />
              </span>
              <h2 className="text-lg font-bold">{t("contact_billing")}</h2>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">
                  {t("contact_billing_op_label")}
                </div>
                <div className="mt-1 font-mono text-base font-semibold">Maventa</div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">
                  {t("contact_billing_op")}
                </div>
                <div className="mt-1 font-mono text-base font-semibold">003711352079</div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">
                  {t("contact_billing_ovt")}
                </div>
                <div className="mt-1 font-mono text-base font-semibold">003721291126</div>
              </div>
            </div>
          </div>
        </FadeIn>

      </Section>
    </>
  );
}
