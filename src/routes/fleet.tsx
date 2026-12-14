import { createFileRoute } from "@tanstack/react-router";
import { Users, Accessibility, Briefcase, Zap } from "lucide-react";
import { SiteLayout, Section, FadeIn } from "@/components/SiteLayout";
import { useI18n } from "@/lib/i18n";
import { canonical } from "@/config/site";
import octaviaAsset from "@/assets/fleet-octavia.jpg.asset.json";
import octaviaBlue from "@/assets/fleet-octavia-blue-wide.jpg";
import fordAsset from "@/assets/fleet-ford-connect.jpg.asset.json";
import bz4xAsset from "@/assets/fleet-itl-298.jpg.asset.json";
import transitAsset from "@/assets/fleet-frm-524.jpg.asset.json";

const octavia = octaviaAsset.url;
const ford = fordAsset.url;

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
    links: [canonical("/fleet")],
  }),
  component: FleetPage,
});

function FleetPage() {
  const { t, lang } = useI18n();
  const en = lang === "en";

  const cars: {
    img: string;
    fallback?: string;
    alt?: string;
    name: string;
    tag: string;
    seats?: string;
    icon: typeof Users;
    pos: string;
    desc: string;
  }[] = [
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
      img: "/fleet/ITL-298.jpg",
      fallback: bz4xAsset.url,
      alt: en ? "Toyota bZ4X Touring fully electric taxi" : "Toyota bZ4X Touring -täyssähkötaksi",
      name: "Toyota bZ4X Touring",
      tag: en ? "Fully electric" : "Täyssähkö",
      seats: en ? "4 passengers" : "1+4",
      icon: Zap,
      pos: "50% 50%",
      desc: en
        ? "A quiet, zero-emission electric car for everyday trips and longer journeys."
        : "Hiljainen ja päästötön täyssähköauto arkeen ja pidemmille matkoille.",
    },
    {
      img: ford,
      name: "Ford Connect",
      tag: "Esteetön · Pieni",
      seats: "5+1 \u00a0\n",
      icon: Accessibility,
      pos: "50% 50%",
      desc: "Pienempi esteetön taksi: 6 paikkaa tai 5 paikkaa + 1 pyörätuoli.",
    },
    {
      img: "/fleet/FRM-524.jpg",
      fallback: transitAsset.url,
      alt: en ? "Accessible Ford Transit Custom van with wheelchair lift" : "Esteetön Ford Transit Custom -tila-auto pyörätuolihissillä",
      name: "Ford Transit Custom",
      tag: en ? "Accessible" : "Esteetön",
      seats: "1+8",
      icon: Accessibility,
      pos: "50% 50%",
      desc: en
        ? "An accessible passenger van for groups, wheelchair users and stretcher transport. Up to 8 passengers, 2 wheelchair spaces, or stretcher transport with 4 passengers and 1 stretcher space. Wheelchair lift, max 350 kg."
        : "Esteetön tila-auto ryhmille, pyörätuolin käyttäjille ja paarikuljetuksiin. Enintään 8 matkustajaa, 2 pyörätuolipaikkaa tai paarikuljetus 4 matkustajaa ja 1 paaripaikka. Pyörätuolihissi, max 350 kg.",
    },
  ];

  return (
    <SiteLayout>
      <Section className="!pb-0">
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
                    alt={c.alt ?? `${c.name}, ${c.tag}`}
                    ref={(el) => {
                      if (el && c.fallback && el.complete && el.naturalWidth === 0) el.src = c.fallback;
                    }}
                    onError={(e) => {
                      if (c.fallback && !e.currentTarget.src.endsWith(c.fallback)) e.currentTarget.src = c.fallback;
                    }}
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
                    {c.seats && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary/15 px-2.5 py-1 text-xs font-bold text-primary">
                        <Users className="h-3 w-3" /> {c.seats}
                      </span>
                    )}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.desc}</p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2}>
          <div className="glass mt-8 rounded-3xl px-6 py-5">
            <h3 className="text-xl font-bold">Pikkubussit 10–22 henkilölle</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Suuremmille ryhmille järjestämme kuljetukset yhteistyöverkostomme kautta.
              Ota yhteyttä — räätälöimme ratkaisun tarpeisiisi.
            </p>
          </div>
        </FadeIn>
      </Section>
    </SiteLayout>
  );
}
