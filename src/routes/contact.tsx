import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, FileText } from "lucide-react";
import { SiteLayout, Section, FadeIn, WA_URL } from "@/components/SiteLayout";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Yhteystiedot — Omenaisen Taksit" },
      {
        name: "description",
        content:
          "Soita 040 350 15 15 tai Kela-taksi 0800 414 720. Toimisto Kouvolassa, varikko Kotkassa.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { t } = useI18n();
  return (
    <SiteLayout>
      <Section>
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
              <a href="tel:0403501515" className="mt-1 block">
                <div className="text-3xl font-extrabold tracking-tight text-foreground transition-colors hover:text-primary">
                  040 350 15 15
                </div>
              </a>
              <a
                href={WA_URL}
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
                Kela-taksi (maksuton)
              </div>
              <a href="tel:0800414720" className="mt-1 block">
                <div className="text-3xl font-extrabold tracking-tight text-foreground transition-colors hover:text-kela">
                  {t("kela_num_kymenlaakso")}
                </div>
                <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-kela/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-kela">
                  <MapPin className="h-3 w-3" /> {t("kela_region_kymenlaakso")}
                </div>
              </a>
              <a
                href="tel:0800414740"
                className="mt-5 flex items-center justify-between gap-3 border-t border-white/5 pt-4"
              >
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {t("kela_region_paijathame")}
                </span>
                <span className="text-lg font-extrabold tracking-tight text-kela transition-colors hover:text-kela/80">
                  {t("kela_num_paijathame")}
                </span>
              </a>
            </div>
          </FadeIn>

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
    </SiteLayout>
  );
}
