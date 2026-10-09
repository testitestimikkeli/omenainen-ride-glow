import { createFileRoute } from "@tanstack/react-router";
import { Users, Accessibility, HeartPulse, Briefcase } from "lucide-react";
import { SiteLayout, Section, FadeIn } from "@/components/SiteLayout";
import { useI18n } from "@/lib/i18n";
import volvo from "@/assets/fleet-volvo.jpg";
import octaviaAsset from "@/assets/fleet-octavia.jpg.asset.json";
import octaviaBlueAsset from "@/assets/fleet-octavia-blue.jpg.asset.json";
import ford from "@/assets/fleet-ford.jpg";
import mb from "@/assets/fleet-mb316.jpg";

const octavia = octaviaAsset.url;
const octaviaBlue = octaviaBlueAsset.url;

export const Route = createFileRoute("/fleet")({
  head: () => ({
    meta: [
      { title: "Kalusto — Omenaisen Taksit" },
      {
        name: "description",
        content:
          "Tutustu kalustomme: Volvo S90, Skoda Octavia valkoisena ja tummansinisenä, Ford Connect ja Mercedes-Benz 316 — esteetön ja paaritaksi.",
      },
    ],
  }),
  component: FleetPage,
});

function FleetPage() {
  const { t } = useI18n();

  const cars = [
    {
      img: volvo,
      name: "Volvo S90",
      tag: "Premium · Musta sedan",
      seats: "1+4",
      icon: Briefcase,
      pos: "50% 50%",
      desc: "Tyylikäs ja äänetön premium-luokan sedan – täydellinen liikematkoille ja erikoistilaisuuksiin.",
    },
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
      pos: "50% 100%",
      desc: "Sama tilava Octavia-farmari tummansinisenä. Runsas tavaratila ja mukava matka – arkikuljetuksiin ja matkatavaroille.",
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
      img: mb,
      name: "Mercedes-Benz 316",
      tag: "Esteetön · Paari / 2x pyörätuoli",
      seats: "Paari + saattajat",
      icon: HeartPulse,
      pos: "50% 50%",
      desc: "Suurempi esteetön kuljetuskalusto: paari tai kaksi pyörätuolia.",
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

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {cars.map((c, i) => (
            <FadeIn key={`${c.name}-${c.tag}`} delay={i * 0.08}>
              <article className="glass group h-full overflow-hidden rounded-3xl transition-all hover:-translate-y-1 hover:glow-primary">
                <div className="relative aspect-[16/10] overflow-hidden bg-card">
                  <img
                    src={c.img}
                    alt={`${c.name}, ${c.tag}`}
                    loading="lazy"
                    width={1280}
                    height={896}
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
