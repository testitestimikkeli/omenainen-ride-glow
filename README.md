# Omenainen Taxi Elevate

MASTER PROMPT FOR LOVABLE AI: OMENAISEN TAKSIT REBUILD
Objective: Build a complete, highly-converting, premium corporate website for "Omenaisen Taksit", a reliable and high-quality taxi company operating in the Kymenlaakso region (Kotka/Kouvola), Finland. The site must be a massive visual upgrade from a basic WordPress blog to a modern, dynamic, app-like web experience focused on instant contact and trust.
1. Technical Stack & Architecture
Framework: React + Vite + Tailwind CSS.
Routing: React Router DOM (Multi-Page Application feel, but seamless transitions).
Routes: / (Home), /fleet (Kalusto), /pricing (Hinnasto), /contact (Yhteystiedot).
State Management: React Context for Language Toggle (Global Finnish / English switch. Default: Finnish).
Animations: framer-motion for high-end, fluid animations.
Icons: lucide-react (Use heavily for contact, vehicle types, and trust badges).
2. Visual Identity & UX ("Premium Mobility & The Green Apple")
Theme - Premium Dark/Sleek: Base background should be deep rich dark gray/almost black (e.g., #0f172a or #111827) to give a luxury feel (matching their black Volvo S90). Use subtle mesh gradients in the background to avoid flatness.
Accents - "Apple Green": Vibrant, high-contrast neon/apple green (e.g., #22c55e or #10b981) for primary Call-To-Action (CTA) buttons, links, and icon highlights. This plays on the company name "Omenainen" (Apple-like) and signals "GO/Available".
Secondary Colors: Clean whites and light grays for typography to ensure maximum readability against the dark background.
UI Components: Use Glassmorphism (translucent backgrounds with blur effects, backdrop-blur-md, subtle white/gray borders) for cards, navigation bars, and sticky menus.
Typography: 'Inter' or 'Plus Jakarta Sans'. Bold, geometric headers, clean and highly legible body text.
Vibe: Instant, Safe, Exclusive but Accessible, Local, High-Tech.
3. Conversion & Interaction Strategy (CRITICAL)
Sticky Floating Action Bar (Mobile & Desktop): A persistent bottom or side bar with two massive, glowing buttons:
Standard Taxi: "Tilaa taksi: 040 350 15 15" (Green).
Kela Taxi: "Kela-taksi: 0800 415 750" (Blue or distinct color to prevent confusion).
Animations: * Hero: Smooth fade-in and slight scale-down of background.
Scroll: Elements should slide up gently (y: 30, opacity: 0 to 1) using Framer Motion's whileInView.
Hover: Cards and buttons should have a slight lift (scale: 1.02) and glowing drop-shadow effects on hover.
4. Page-Specific Content & Layout
A. Navigation Bar (Glassmorphic & Sticky)
Left: Logo or stylized text <span className="text-green-500 font-bold">Omenaisen</span> Taksit with a subtle apple icon.
Center: Links (Etusivu, Kalusto, Hinnasto, Yhteystiedot).
Right: Language Toggle (FI/EN) + Small "Intranet" login icon (lock) for drivers.
B. Home Page (/)
Hero Section: Full viewport height.
Background: Darkened, high-quality image of a sleek black car at night, or an abstract sleek dark motion background.
Headline: "Luotettavaa taksipalvelua Kymenlaaksossa." (Massive typography).
Subhead: "Ammattitaitoiset kuljettajat ja laadukas kalusto Kotkan ja Kouvolan alueella. Ympäri vuorokauden."
Dual CTA: Two large, unmistakable buttons for the standard number and Kela number.
Trust Signals Bar: Just below the hero. Horizontal scrolling or grid of badges:
"Suomen Vahvimmat Hopea 2025" (Shield Icon)
"Luotettava Kumppani 2.0" (Check Icon)
"Let's Go Taksi -perhettä" (Star Icon).
Services Grid (3 Cards using Glassmorphism):
Premium & Standard: "Henkilöautot ja farmarit" (Car icon).
Esteetön & Paari: "Pyörätuoli- ja paarikuljetukset" (Wheelchair icon). Include text: "Ford Connect 5+1 ja MB 316 paari/2x pyörätuoli".
Kela-kuljetukset: Highlight the 0800 415 750 number again. Explain to provide car number (e.g., 8417, 8428) when ordering. Välityspalvelu: 0ride.
C. Fleet Page (/fleet)
Layout: Stunning image gallery/grid with vehicle specs.
Items:
Volvo S90 (Musta Sedan) - Premium.
Skoda Octavia (Valkoinen & Tummansininen Farmari).
Ford Connect (Pieni esteetön, 6 paikkaa tai 5 + 1 pyörätuoli).
Mercedes Benz 316 (Esteetön, paari tai 2 pyörätuolia).
Pikkubussit (10-22 hlö yhteistyöverkoston kautta).
D. Pricing Page (/pricing)
Layout: Modern, easy-to-read pricing tables. Do not use boring raw HTML tables; use responsive grid cards.
Base Fares: Arkisin 07-18: 5,20€ / Muulloin: 8,30€.
Kilometer & Time: 1,25€/km (day) / 2,01€/km (night). Time: 0,89€/min (day) / 0,38€/min (night).
Add-ons List: Avustamislisät (pyörätuoli 16,30€, porras 32,60€, paari 49,20€), Eläinlisä (5,20€), Isot tavarat (7,80€), Odotusmaksu (1,17€/min).
Note: "Kiinteä hinta voidaan sopia ennen matkaa."
E. Contact & Footer (/contact)
Contact Grid:
Call: 040 350 15 15.
Email: kyyti@taksi.omenainen.fi (Make clickable).
Locations: Kotka (Takojantie 23) & Kouvola (Posti: Puhjontie 17 A 17).
Footer:
Company info, copyright.
Billing info (Maventa, Verkkolaskuosoite: 003711352079, OVT: 003721291126).
Discreet "Kuljettajien Intranet" link at the very bottom corner.
5. Translation Dictionary (Strict JSON mapping for Context)
JavaScript
const translations = {
  fi: {
    nav_home: "Etusivu",
    nav_fleet: "Kalusto",
    nav_pricing: "Hinnasto",
    nav_contact: "Yhteystiedot",
    hero_title: "Luotettavaa taksipalvelua Kymenlaaksossa",
    hero_subtitle: "Laadukas kalusto ja ammattitaitoiset kuljettajat Kotkan ja Kouvolan alueella 24/7. Olemme osa Let's Go -perhettä.",
    cta_standard: "Tilaa taksi: 040 350 15 15",
    cta_kela: "Kela-taksi: 0800 415 750",
    trust_strong: "Suomen Vahvimmat Hopea 2025",
    trust_partner: "Luotettava Kumppani",
    services_title: "Palvelumme",
    srv_standard_title: "Henkilöautot ja Farmarit",
    srv_standard_desc: "Premium-luokan kyytiä arkeen ja juhlaan. Esim. musta Volvo S90 ja tilavat Skoda Octaviat.",
    srv_access_title: "Esteettömät ja Paarikuljetukset",
    srv_access_desc: "Kalustossamme pyörätuoli- ja paaritaksit turvalliseen liikkumiseen (Ford Connect & MB 316).",
    srv_kela_title: "Kela-kuljetukset",
    srv_kela_desc: "Tilaa maksutta numerosta 0800 415 750. Muista mainita toivomasi auton numero tilatessa (esim. 8417, 8428, 8430, 8437, 8449).",
    fleet_title: "Monipuolinen Kalustomme",
    pricing_title: "Hinnasto",
    price_base_day: "Lähtömaksu (Ark. 07-18)",
    price_base_night: "Lähtömaksu (Muulloin)",
    price_fixed: "Kiinteä hinta sovittavissa kuljettajan kanssa ennen matkaa.",
    contact_title: "Ota Yhteyttä",
    contact_billing: "Laskutustiedot",
    intranet: "Kuljettajien Intranet"
  },
  en: {
    nav_home: "Home",
    nav_fleet: "Our Fleet",
    nav_pricing: "Pricing",
    nav_contact: "Contact",
    hero_title: "Reliable Taxi Service in Kymenlaakso",
    hero_subtitle: "High-quality fleet and professional drivers in the Kotka and Kouvola regions, available 24/7.",
    cta_standard: "Book a Taxi: 040 350 15 15",
    cta_kela: "Kela (Medical) Taxi: 0800 415 750",
    trust_strong: "Strongest in Finland Silver 2025",
    trust_partner: "Reliable Partner",
    services_title: "Our Services",
    srv_standard_title: "Sedans & Estates",
    srv_standard_desc: "Premium rides for everyday and special occasions. Featuring black Volvo S90 and spacious Skoda Octavias.",
    srv_access_title: "Accessible & Stretcher Transport",
    srv_access_desc: "Wheelchair and stretcher accessible vehicles for safe transit (Ford Connect & MB 316).",
    srv_kela_title: "Kela (Medical) Transport",
    srv_kela_desc: "Order toll-free at 0800 415 750. Remember to mention your preferred car number when ordering.",
    fleet_title: "Our Versatile Fleet",
    pricing_title: "Pricing",
    price_base_day: "Base Fare (Weekdays 07-18)",
    price_base_night: "Base Fare (Other times)",
    price_fixed: "Fixed prices can be agreed upon with the driver before the trip.",
    contact_title: "Contact Us",
    contact_billing: "Billing Information",
    intranet: "Driver Intranet"
  }
};
Final Instruction for Lovable: DO NOT build a simple white page. Embrace a high-end, dark mode aesthetic. Use Lucide icons creatively. Ensure the "Call Now" buttons are the most visually prominent elements on the screen, mimicking the usability of modern ride-hailing apps (like Uber or Yango) but adapted for a local, premium Finnish taxi business. Add smooth scroll animations to all sections.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://omenainen-ride-glow.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/3b14b547-57e5-4afd-9d57-f4204d6b72aa).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

