import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { SiteLayout, Section, FadeIn } from "@/components/SiteLayout";
import { useI18n } from "@/lib/i18n";
import { canonical } from "@/config/site";

const TITLE = { fi: "Tietosuojaseloste | Omenaisen Taksit", en: "Privacy policy | Omenaisen Taksit" };
const DESC =
  "Omenaisen Taksit -sivuston tietosuojaseloste: mitä tietoja käsittelemme, kävijäseuranta vain suostumuksella ja oikeutesi.";

export const Route = createFileRoute("/tietosuoja")({
  head: () => ({
    meta: [
      { title: TITLE.fi },
      { name: "description", content: DESC },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: TITLE.fi },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [canonical("/tietosuoja")],
  }),
  component: PrivacyPage,
});

type Block = { lead?: string; text?: string; lines?: string[] };
type Doc = { title: string; note?: string; updated: string; sections: { h: string; blocks: Block[] }[] };

const content: { fi: Doc; en: Doc } = {
  fi: {
    title: "Tietosuojaseloste",
    updated: "Päivitetty 14.12.2026",
    sections: [
      {
        h: "Rekisterinpitäjä",
        blocks: [
          {
            lines: [
              "Omenaisen Taksit Tmi (Y-tunnus 1135207-9)",
              "Puhjontie 17 A 17, 45720 Kuusankoski",
              "Puhelin 040 350 15 15, sähköposti taksi@omenainen.fi",
            ],
          },
        ],
      },
      {
        h: "Mitä tietoja käsittelemme ja miksi",
        blocks: [
          {
            lead: "Sivuston käyttö.",
            text: "Sivuston palvelin (Netlify) tallentaa teknisiä lokitietoja, kuten IP-osoitteen, selaimen tiedot ja käyntiajan. Tietoja käytetään sivuston toimivuuden ja tietoturvan varmistamiseen. Käsittely perustuu oikeutettuun etuumme pitää sivusto toiminnassa ja turvallisena.",
          },
          {
            lead: "Kävijäseuranta (Google Analytics).",
            text: "Jos annat luvan, käytämme Google Analytics 4 -palvelua nähdäksemme, miten sivustoa käytetään, esimerkiksi mitä sivuja katsotaan ja kuinka moni painaa soittonappia. Google Analytics tallentaa selaimeesi evästeitä (_ga ja _ga_*). Emme yhdistä tietoja sinuun henkilönä. Käsittely perustuu suostumukseesi, ja voit perua sen milloin tahansa sivun alalaidan Evästeasetukset-linkistä. Analytiikkatietoja säilytetään 14 kuukautta.",
          },
          {
            lead: "Yhteydenotot.",
            text: "Kun soitat, lähetät sähköpostia, WhatsApp-viestin tai salatun viestin Turvapostin kautta, käsittelemme viestissä antamiasi tietoja (esim. nimi, puhelinnumero ja matkan tiedot) kyydin järjestämiseksi ja asiakaspalveluun. Käsittely perustuu sopimukseen tai sen valmisteluun. Säilytämme tietoja vain niin kauan kuin se on tarpeen palvelun, laskutuksen ja lakisääteisten velvoitteiden vuoksi.",
          },
          {
            lead: "Kela-kyydit.",
            text: "Kela-korvattavat kyydit tilataan Kelan tilausvälityksen numerosta. Tilausvälitys käsittelee tilauksen tiedot omien käytäntöjensä mukaisesti, ja saamme siltä kyydin suorittamiseen tarvittavat tiedot. Tilausten tietoja ei käsitellä tämän sivuston kautta.",
          },
        ],
      },
      {
        h: "Välttämätön tallennus selaimeen",
        blocks: [
          {
            text: "Sivusto tallentaa selaimesi muistiin (localStorage) evästevalintasi ja mahdollisen kielivalintasi. Ne ovat välttämättömiä sivuston toiminnalle, eikä niitä käytetä seurantaan.",
          },
        ],
      },
      {
        h: "Tietojen vastaanottajat ja siirrot EU:n ulkopuolelle",
        blocks: [
          {
            text: "Käytämme palveluntarjoajia, jotka käsittelevät tietoja puolestamme: Netlify Inc. (sivuston palvelin) ja Google (Google Analytics, vain suostumuksella). Palveluntarjoajat voivat käsitellä tietoja myös Yhdysvalloissa. Siirrot perustuvat EU–USA-tietosuojakehykseen tai Euroopan komission hyväksymiin vakiosopimuslausekkeisiin.",
          },
          { text: "Emme myy tai luovuta tietoja markkinointiin." },
        ],
      },
      {
        h: "Oikeutesi",
        blocks: [
          {
            text: "Sinulla on oikeus saada tietää, mitä tietoja sinusta käsitellään, pyytää virheellisten tietojen korjaamista tai tietojen poistamista, rajoittaa tai vastustaa käsittelyä sekä perua antamasi suostumus. Lähetä pyyntö osoitteeseen taksi@omenainen.fi.",
          },
          {
            text: "Jos katsot, että tietojasi käsitellään lainvastaisesti, voit tehdä valituksen tietosuojavaltuutetun toimistolle (tietosuoja.fi).",
          },
        ],
      },
    ],
  },
  en: {
    title: "Privacy policy",
    note: "This is a translation. The Finnish version is the official one.",
    updated: "Updated 14 December 2026",
    sections: [
      {
        h: "Data controller",
        blocks: [
          {
            lines: [
              "Omenaisen Taksit Tmi (Business ID 1135207-9)",
              "Puhjontie 17 A 17, 45720 Kuusankoski, Finland",
              "Phone 040 350 15 15, email taksi@omenainen.fi",
            ],
          },
        ],
      },
      {
        h: "What data we process and why",
        blocks: [
          {
            lead: "Use of the site.",
            text: "The site's server (Netlify) stores technical log data such as your IP address, browser details and the time of your visit. The data is used to keep the site working and secure. The processing is based on our legitimate interest in keeping the site running and safe.",
          },
          {
            lead: "Visitor analytics (Google Analytics).",
            text: "If you give permission, we use Google Analytics 4 to see how the site is used, for example which pages are viewed and how many visitors press the call button. Google Analytics stores cookies in your browser (_ga and _ga_*). We do not connect the data to you as a person. The processing is based on your consent, and you can withdraw it at any time from the Cookie settings link at the bottom of the page. Analytics data is kept for 14 months.",
          },
          {
            lead: "Contacting us.",
            text: "When you call, send an email, a WhatsApp message or an encrypted message via Turvaposti, we process the information you give in the message (e.g. name, phone number and trip details) to arrange your ride and for customer service. The processing is based on a contract or on preparing one. We keep the data only for as long as it is needed for the service, invoicing and legal obligations.",
          },
          {
            lead: "Kela rides.",
            text: "Rides reimbursed by Kela are booked from the number of Kela's booking service. The booking service processes the booking details according to its own practices, and we receive from it the information needed to carry out the ride. Booking details are not processed through this website.",
          },
        ],
      },
      {
        h: "Essential storage in your browser",
        blocks: [
          {
            text: "The site stores your cookie choice and your language choice, if any, in your browser's memory (localStorage). They are necessary for the site to work and are not used for tracking.",
          },
        ],
      },
      {
        h: "Recipients of data and transfers outside the EU",
        blocks: [
          {
            text: "We use service providers that process data on our behalf: Netlify Inc. (the site's server) and Google (Google Analytics, only with consent). The service providers may also process data in the United States. The transfers are based on the EU–US Data Privacy Framework or on standard contractual clauses approved by the European Commission.",
          },
          { text: "We do not sell data or disclose it for marketing." },
        ],
      },
      {
        h: "Your rights",
        blocks: [
          {
            text: "You have the right to know what data about you is processed, to ask for incorrect data to be corrected or for data to be deleted, to restrict or object to the processing, and to withdraw the consent you have given. Send your request to taksi@omenainen.fi.",
          },
          {
            text: "If you believe your data is being processed unlawfully, you can lodge a complaint with the Office of the Data Protection Ombudsman (tietosuoja.fi).",
          },
        ],
      },
    ],
  },
};

function PrivacyPage() {
  const { lang } = useI18n();
  const doc = content[lang];
  useEffect(() => {
    document.title = TITLE[lang];
  }, [lang]);

  return (
    <SiteLayout>
      <Section className="!pb-0">
        <FadeIn>
          <article className="max-w-[70ch]">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{doc.title}</h1>
            {doc.note && <p className="mt-4 text-sm italic text-muted-foreground">{doc.note}</p>}
            <p className="mt-3 text-sm text-muted-foreground">{doc.updated}</p>
            {doc.sections.map((s) => (
              <section key={s.h} className="mt-10">
                <h2 className="text-2xl font-bold tracking-tight">{s.h}</h2>
                {s.blocks.map((b, i) => (
                  <p key={i} className="mt-4 leading-relaxed text-muted-foreground">
                    {b.lead && <strong className="font-semibold text-foreground">{b.lead} </strong>}
                    {b.text}
                    {b.lines?.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </p>
                ))}
              </section>
            ))}
          </article>
        </FadeIn>
      </Section>
    </SiteLayout>
  );
}
