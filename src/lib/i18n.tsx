import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export const translations = {
  fi: {
    nav_home: "Etusivu",
    nav_fleet: "Kalusto",
    nav_pricing: "Hinnasto",
    nav_contact: "Yhteystiedot",
    hero_eyebrow: "Kymenlaakso · 24/7",
    hero_title: "Luotettavaa taksipalvelua Kymenlaaksossa",
    hero_subtitle:
      "Laadukas kalusto ja ammattitaitoiset kuljettajat Kouvolan, Kotkan, Haminan sekä Iitin ja Kausalan alueella ympäri vuorokauden. Kattava kumppaniverkosto koko maassa, luotettavaa suomalaista asiakaspalvelua.",
    cta_standard: "Tilaa taksi",
    cta_kela: "Kela-taksi",
    cta_standard_full: "Tilaa taksi: 040 350 15 15",
    cta_kela_order: "Tilaa Kela-taksi",
    cta_whatsapp: "Tilaa WhatsAppilla",
    kela_panel_title: "Kela-taksi",
    trust_strong: "Suomen Vahvimmat \nAA-luokitus \n2025, 2026",
    trust_partner: "Luotettava Kumppani 2.0",
    trust_letsgo: "Taksiliiton Jäsenyritys",
    trust_24h: "Palvelua 24/7",
    services_title: "Palvelumme",
    services_sub: "Räätälöityjä kuljetuksia jokaiseen tarpeeseen.",
    srv_standard_title: "Henkilöautot ja Farmarit",
    srv_standard_desc:
      "Premium-luokan kyytiä arkeen ja juhlaan. Tilavat Skoda Octavia -farmarit valkoisena ja tummansinisenä sekä täyssähkö Toyota bZ4X Touring.",
    srv_access_title: "Esteettömät ja Paarikuljetukset",
    srv_access_desc:
      "Pyörätuoli- ja paaritaksit turvalliseen liikkumiseen. Ford Connect (5+1): 6 paikkaa tai 5 paikkaa + 1 pyörätuoli. Ford Transit Custom: 1+8, 2 pyörätuolipaikkaa tai 4 matkustajaa + 1 paaripaikka, hissi max 350 kg.",
    srv_kela_title: "Kela-kuljetukset",
    srv_kela_desc:
      "Maksuttomat Kela-kuljetukset Kouvolasta, Kotkasta, Haminasta ja Iitistä sekä Päijät-Hämeestä. Tilaa sen maakunnan numerosta, josta matkasi alkaa, ja muista kertoa toivetaksitunnus. Välityspalvelu: Lahden Aluetaksi.",
    fleet_title: "Monipuolinen Kalustomme",
    fleet_sub: "Tyylikkäitä premium-autoja sekä esteettömiä erikoiskalustoja.",
    pricing_title: "Hinnasto",
    pricing_sub: "Selkeät hinnat — ei piilokuluja.",
    price_base_day: "Lähtömaksu (Ark. 07–18)",
    price_base_night: "Lähtömaksu (Muulloin)",
    price_km_day: "Kilometrihinta (päivä)",
    price_km_night: "Kilometrihinta (yö)",
    price_time_day: "Aikahinta (päivä)",
    price_time_night: "Aikahinta (yö)",
    price_addons: "Lisämaksut",
    addon_wheelchair: "Pyörätuoliavustus",
    addon_stairs: "Porrasavustus",
    addon_stretcher: "Paariavustus",
    addon_animal: "Eläinlisä",
    addon_luggage: "Isot tavarat",
    addon_wait: "Odotusmaksu",
    price_fixed: "Kiinteä hinta voidaan sopia kuljettajan kanssa ennen matkaa.",
    contact_title: "Ota Yhteyttä",
    contact_sub: "Soita, lähetä viestiä tai poikkea toimipisteellämme.",
    contact_phone: "Puhelin",
    contact_email: "Sähköposti",
    contact_kotka: "Kotka",
    contact_kouvola: "Kouvola",
    contact_office: "Toimisto",
    contact_depot: "Varikko",
    contact_billing: "Laskutustiedot",
    contact_billing_op: "Verkkolaskuosoite",
    contact_billing_ovt: "OVT",
    contact_billing_op_label: "Operaattori",
    price_preview_title: "Hinnat lyhyesti",
    price_preview_sub: "Perusmaksut ja matkahinnat yhdellä silmäyksellä.",
    price_day_label: "Päiväaika",
    price_day_note: "Arkisin 07–18",
    price_night_label: "Ilta & Viikonloppu",
    price_night_note: "Muulloin",
    price_view_all: "Katso koko hinnasto",
    footer_rights: "Kaikki oikeudet pidätetään.",
    footer_tag: "Premium-taksipalvelua Kouvolassa, Kotkassa, Haminassa ja Iitissä.",
    kela_info_title: "Kela-taksin tilaaminen",
    kela_info_intro: "Tilaa Kela-taksi sen maakunnan numerosta, josta matkasi alkaa. Numerot ovat maksuttomia.",
    kela_call: "Soita",
    kela_toive_title: "Muista kertoa tilatessa toivetaksitunnus, jos haluat tutun auton ja kuljettajan.",
    kela_toive_list: "Toivetaksit",
    avainlippu_alt: "Avainlippu – Suomalaista palvelua -merkki",
    avainlippu_lupa: "Lupanumero 51815",
    kela_btn_prefix: "Kela-taksi",
    kela_contact_link: "Tilausohjeet ja toivetaksitunnukset",
    close: "Sulje",
    turva_title: "Salattu viesti (Turvaposti)",
    turva_text: "Lähetä luottamukselliset tiedot meille salattuna Turvapostin kautta.",
    turva_send: "Lähetä salattu viesti",
    turva_strong: "Vahva tunnistautuminen",
    contact_kela_title: "Kela-taksi (maksuton)",
    available_now: "Saatavilla nyt",
    consent_label: "Evästeasetukset",
    consent_text:
      "Käytämme Google Analyticsia sivuston kehittämiseen vain, jos annat siihen luvan. Valintasi voit muuttaa milloin tahansa sivun alalaidasta.",
    consent_accept: "Hyväksy analytiikka",
    consent_essential: "Vain välttämättömät",
    privacy_link: "Tietosuojaseloste",
  },
  en: {
    nav_home: "Home",
    nav_fleet: "Fleet",
    nav_pricing: "Pricing",
    nav_contact: "Contact",
    hero_eyebrow: "Kymenlaakso · 24/7",
    hero_title: "Reliable taxi service in Kymenlaakso",
    hero_subtitle:
      "Quality vehicles and professional drivers around the clock in Kouvola, Kotka, Hamina, Iitti and Kausala. A nationwide partner network and reliable Finnish customer service.",
    cta_standard: "Book a Taxi",
    cta_kela: "Kela Taxi",
    cta_standard_full: "Book a Taxi: 040 350 15 15",
    cta_kela_order: "Order a Kela taxi",
    cta_whatsapp: "Order by WhatsApp",
    kela_panel_title: "Kela taxi",
    trust_strong: "Strongest in Finland Silver 2025",
    trust_partner: "Reliable Partner 2.0",
    trust_letsgo: "Member of Let's Go Taksi",
    trust_24h: "Service 24/7",
    services_title: "Our Services",
    services_sub: "Tailored transport for every need.",
    srv_standard_title: "Sedans & Estates",
    srv_standard_desc:
      "Premium rides for everyday and special occasions. Spacious Skoda Octavia estates in white and dark blue, plus the fully electric Toyota bZ4X Touring.",
    srv_access_title: "Accessible & Stretcher Transport",
    srv_access_desc:
      "Wheelchair and stretcher accessible vehicles for safe transit. Ford Connect (5+1): 6 seats or 5 seats + 1 wheelchair. Ford Transit Custom: 1+8, 2 wheelchair spaces or 4 passengers + 1 stretcher space, lift max 350 kg.",
    srv_kela_title: "Kela (Medical) Transport",
    srv_kela_desc:
      "Free Kela transport from Kouvola, Kotka, Hamina and Iitti as well as Päijät-Häme. Book from the number of the region where your trip starts and remember to give your preferred taxi ID. Dispatch service: Lahden Aluetaksi.",
    fleet_title: "Our Versatile Fleet",
    fleet_sub: "Stylish premium cars and specialized accessible vehicles.",
    pricing_title: "Pricing",
    pricing_sub: "Clear pricing — no hidden fees.",
    price_base_day: "Base Fare (Mon–Fri 07–18)",
    price_base_night: "Base Fare (Other times)",
    price_km_day: "Per kilometre (day)",
    price_km_night: "Per kilometre (night)",
    price_time_day: "Per minute (day)",
    price_time_night: "Per minute (night)",
    price_addons: "Add-ons",
    addon_wheelchair: "Wheelchair assistance",
    addon_stairs: "Stair assistance",
    addon_stretcher: "Stretcher assistance",
    addon_animal: "Pet surcharge",
    addon_luggage: "Large luggage",
    addon_wait: "Waiting fee",
    price_fixed: "A fixed price can be agreed with the driver before the trip.",
    contact_title: "Contact Us",
    contact_sub: "Call, email, or visit one of our locations.",
    contact_phone: "Phone",
    contact_email: "Email",
    contact_kotka: "Kotka",
    contact_kouvola: "Kouvola",
    contact_office: "Office",
    contact_depot: "Depot",
    contact_billing: "Billing Information",
    contact_billing_op: "E-invoice address",
    contact_billing_ovt: "OVT",
    contact_billing_op_label: "Operator",
    price_preview_title: "Pricing at a glance",
    price_preview_sub: "Base fares and travel rates at a glance.",
    price_day_label: "Daytime",
    price_day_note: "Mon–Fri 07–18",
    price_night_label: "Evening & Weekend",
    price_night_note: "Other times",
    price_view_all: "View full pricing",
    footer_rights: "All rights reserved.",
    footer_tag: "Premium taxi service in Kouvola, Kotka, Hamina and Iitti.",
    kela_info_title: "Booking a Kela taxi",
    kela_info_intro: "Book your Kela taxi from the number of the region where your trip starts. The calls are free of charge.",
    kela_call: "Call",
    kela_toive_title: "Remember to give the preferred taxi ID when booking if you'd like a familiar car and driver.",
    kela_toive_list: "Preferred taxis",
    avainlippu_alt: "Key Flag symbol – Finnish Service",
    avainlippu_lupa: "Licence no. 51815",
    kela_btn_prefix: "Kela taxi",
    kela_contact_link: "Booking instructions and preferred taxi IDs",
    close: "Close",
    turva_title: "Encrypted message (Turvaposti)",
    turva_text: "Send confidential information to us encrypted via Turvaposti.",
    turva_send: "Send an encrypted message",
    turva_strong: "Strong authentication",
    contact_kela_title: "Kela taxi (free of charge)",
    available_now: "Available now",
    consent_label: "Cookie settings",
    consent_text:
      "We use Google Analytics to improve the site only with your permission. You can change your choice at any time at the bottom of the page.",
    consent_accept: "Accept analytics",
    consent_essential: "Essential only",
    privacy_link: "Privacy policy",
  },
} as const;

export type Lang = keyof typeof translations;
export type TKey = keyof typeof translations.fi;

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: TKey) => string };
const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fi");

  useEffect(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem("lang") : null;
    if (stored === "fi" || stored === "en") setLangState(stored);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("lang", l);
  };

  const t = (k: TKey) => translations[lang][k] ?? k;
  return <I18nContext.Provider value={{ lang, setLang, t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
