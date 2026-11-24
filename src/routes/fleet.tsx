import { createFileRoute } from "@tanstack/react-router";
import { Users, Accessibility, Briefcase, Zap } from "lucide-react";
import { SiteLayout, Section, FadeIn } from "@/components/SiteLayout";
import { useI18n } from "@/lib/i18n";
import octaviaAsset from "@/assets/fleet-octavia.jpg.asset.json";
import octaviaBlue from "@/assets/fleet-octavia-blue-wide.jpg";
import fordAsset from "@/assets/fleet-ford-connect.jpg.asset.json";
import bz4xAsset from "@/assets/fleet-itl-298.jpg.asset.json";
import transitAsset from "@/assets/fleet-frm-524.jpg.asset.json";

const octavia = octaviaAsset.url;
const ford = fordAsset.url;
const bz4x = bz4xAsset.url;
const transit = transitAsset.url;

export const Route = createFileRoute("/fleet")({
  head: () => ({
    meta: [
      { title: "Kalusto — Omenaisen Taksit" },
      {
        name: "description",
        content:
          "Tutustu kalustomme: Skoda Octavia -farmarit valkoisena ja tummansinisenä, täyssähkö Toyota bZ4X Touring sekä esteettömät Ford Connect ja Ford Transit Custom — 1+8 matkustajaa, 2 pyörätuolipaikkaa tai paaripaikka.",
      },
    ],
  }),
  component: FleetPage,
});

function FleetPage() {
  const { t } = useI18n();

  const cars = [
    {
      img: octavia,
      name: "Skoda Octavia",
      tag: "Farmari · Valkoinen",
      seats: "1+4",
      icon: Briefcase,
      pos: "50% 50%",
      desc: "Tilava farmari runsaalla tavaratilalla. Mukava arkikuljetuksiin ja matkatavaroille.",
    },
    {
      img: octaviaBlue,
      name: "Skoda Octavia",
      tag: "Farmari · Tummansininen",
      seats: "1+4",
      icon: Briefcase,
      pos: "50% 50%",
      desc: "Sama tilava Octavia-farmari tummansinisenä. Runsas tavaratila ja mukava matka – arkikuljetuksiin ja matkatavaroille.",
    },
    {
      img: bz4x,
      name: "Toyota bZ4X Touring",
      tag: "Täyssähkö · Farmari",
      seats: "1+4",
      icon: Zap,
      pos: "50% 50%",
      desc: "Täyssähkö Toyota bZ4X Touring: hiljainen ja päästötön kyyti arkeen ja juhlaan. Tilava farmari 1+4 matkustajalle.",
    },
    {
      img: ford,
      name: "Ford Connect",
      tag: "Esteetön · Pieni",
      seats: "5+1 / 6 hlö",
      icon: Accessibility,
      pos: "50% 50%",
      desc: "Pienempi esteetön taksi: 6 paikkaa tai 5 paikkaa + 1 pyörätuoli.",
    },
    {
      img: transit,
      name: "Ford Transit Custom",
      tag: "Esteetön · Iso",
      seats: "1+8",
      icon: Accessibility,
      pos: "50% 50%",
      desc: "Iso esteetön taksi: 1+8 matkustajaa, 2 pyörätuolipaikkaa tai 4 matkustajaa + 1 paaripaikka. Hissi max 350 kg.",
    },
  ];

  return (
    <SiteLayout>
      <Section>
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            {t("nav_fleet")}
          </p>
          <h1 className="mt-3 max-w-2xl text-5xl font-extrabold tracking-tight sm:text-6xl">
            {t("fleet_title")}
          </h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">{t("fleet_sub")}</p>
        </FadeIn>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cars.map((c, i) => (
            <FadeIn key={`${c.name}-${c.tag}`} delay={i * 0.08}>
              <article className="glass group h-full overflow-hidden rounded-3xl transition-all hover:-translate-y-1 hover:glow-primary">
                <div className="relative aspect-[16/10] overflow-hidden bg-card">
                  <img
                    src={c.img}
                    alt={`${c.name}, ${c.tag}`}
                    loading="lazy"
                    width={1280}
                    height={800}
                    style={{ objectPosition: c.pos }}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-card/20 to-transparent" />
                  <div className="absolute left-4 top-4">
                    <span className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold">
                      <c.icon className="h-3.5 w-3.5 text-primary" /> {c.tag}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="text-2xl font-bold">{c.name}</h2>
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2.5 py-1 text-xs font-bold text-primary">
                      <Users className="h-3 w-3" /> {c.seats}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.desc}</p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2}>
          <div className="glass mt-10 rounded-3xl p-8">
            <h3 className="text-xl font-bold">Pikkubussit 10–22 henkilölle</h3>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
              Suuremmille ryhmille järjestämme kuljetukset yhteistyöverkostomme kautta.
              Ota yhteyttä — räätälöimme ratkaisun tarpeisiisi.
            </p>
          </div>
        </FadeIn>
      </Section>
    </SiteLayout>
  );
}
