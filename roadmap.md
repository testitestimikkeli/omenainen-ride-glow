# Roadmap

- [x] Use uploaded photo (ZPH.jpeg) as the Ford Connect picture on /fleet
- [x] Remove Volvo S90 card from /fleet
- [x] Remove Mercedes-Benz 316 card from /fleet
- [x] Clean up now-unused fleet image files and update page metadata
- [x] Use FPO-250-2.jpeg as the front-page hero picture, dimmed so text stays readable
- [x] Use the uploaded image as the navbar logo, logo only with the background removed
- [x] Verify build + preview after the logo swap
- [x] Zoom the front-page hero out on mobile so more of the car shows (blurred backdrop fills the rest, desktop unchanged)
- [x] Prioritize the Kouvola office address (Puhjontie 17 A 17): first in the footer, left side on /contact; Kotka Takojantie 23 marked as the depot
- [x] Show both Kela numbers everywhere: Kymenlaakso 0800 415 750 and Päijät-Häme TULOSSA (menu in the sticky bar and hero, inline pills on the home service card and the contact card)
- [x] Add a WhatsApp order link for 040 350 15 15 (plain wa.me/358403501515, no prewritten message): hero pill, sticky bar icon, contact card, footer
- [x] Kela numbers updated: Kymenlaakso 0800 414 720 and Päijät-Häme 0800 414 740, both callable and both shown; old 0800 415 750 removed everywhere
- [x] Add Toyota bZ4X Touring (1+4, fully electric, photo ITL-298) and Ford Transit Custom (1+8, 2 wheelchair spaces or 4 passengers + 1 stretcher, lift max 350 kg, photo FRM-524) to /fleet
- [x] Kela call buttons (hero + sticky bar) say only "Tilaa Kela-taksi" / "Order a Kela taxi" and open the same two-number menu
- [x] Ford Transit Custom card: bullet list removed, specs folded into one prose paragraph like every other card
- [x] Remove the empty band above the footer on /pricing (and the same on /fleet, /contact, /): section bottom padding dropped and footer top spacing tightened
- [ ] Swap the ITL-298 / FRM-524 placeholder pictures for the real photos as soon as they are uploaded

Awaiting user:
- Whether to remove the "Gammelstads Taxi" sticker and phone number from the hero / white Octavia photo (now prominent on the front page)
- Whether to remove the hat with pheasant feathers from the blue Octavia photo
- Whether to clean the "GLE VIP" badge and "Carport" window text from the Ford Connect photo
- Whether to hide the sticky bottom phone bar while the hero's own phone buttons are visible
- Whether the navbar logo should keep the exact original rust-orange or stay brightened for the dark bar

Muutosprompti v2 (Pasin palaute):
- [x] Kela-numerot yhteen config-tiedostoon + Kela-inforuutu (modaali / alapaneeli)
- [x] Hero: uusi leipäteksti, kaksi Kela-nappia jotka avaavat inforuudun
- [x] Yhteystiedot: Kela-kortti alueittain + Turvaposti-kortti, footer-linkki
- [x] Kotka & Hamina kaikkiin toimialuelistoihin, meta + areaServed
- [x] Kalusto: Toyota / Transit tekstit, kuvat public/fleet + fallback
- [x] Toivetaksit alueittain Kela-inforuutuun + Avainlippu-merkki (tilastopalkki, footer)
- [ ] Oikeat kuvat public/fleet/ITL-298.jpg ja FRM-524.jpg (odottaa kuvia)

Julkaisuprompti (Netlify / taksi.omenainen.fi):
- [x] Välityspalvelu: Lahden Aluetaksi (FI + EN)
- [x] GA4 vain suostumuksella + tapahtumat (click_call, click_whatsapp, open_kela_info, click_turvaposti)
- [x] Evästeilmoitus + footerin Evästeasetukset-linkki
- [x] Tietosuojaseloste /tietosuoja (FI + EN)
- [x] netlify.toml, canonicalit, sitemap.xml, robots.txt, LocalBusiness url
- [ ] Netlify-julkaisu ei toimi sellaisenaan: sivusto ei ole staattinen index.html-sovellus ja sen runko käyttää inline-skriptejä, jotka annettu CSP estää (odottaa käyttäjän päätöstä)
