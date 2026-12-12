# Bedrijf: de feiten

Bijgewerkt: 6 december 2026. Bron: `lib/constants.ts`, besluiten van de eigenaar, Ads-data.
Klopt hier iets niet meer? Pas het aan en zet de datum erbij.

## Wie en wat
- **Naam:** Computerhulp Zuid-Holland, computerhulpzh.nl. KvK en btw staan in `lib/constants.ts`.
- **Aanbod:** hulp aan huis bij computer, laptop, wifi en internet, printer, e-mail, tablet en telefoon, foto's en back-up, en computerles. Er is ook een losse dienst "website laten maken" (vanaf €795).
- **Wie komt er:** de site zegt "HBO-studenten". Volgens de eigenaar (9 nov 2026) doet hij **alle klussen zelf**. Veel reviews noemen hem bij naam ("Adam"). Hoe dit op de site moet heten, is een open besluit (zie `besluiten.md`).
- **Werkgebied:** Zuid-Holland, met pagina's voor 51 plaatsen. Elke plaats heeft twee varianten: computerhulp en student aan huis. Er is geen vestiging; het is een servicegebied met één Google Bedrijfsprofiel.
- **Openingstijden:** 08:00-22:00, 7 dagen per week. "Meestal binnen 24 uur bij u thuis."
- **Contact:** telefoon 085-8002006 (hoofdroute), WhatsApp, formulier `/afspraak-maken` (twee stappen), `/contact`.

## Wat we NIET doen
- **Reparaties** (hardware, scherm vervangen, laptop repareren). De eigenaar wil dit niet (besluit 25 nov 2026).
- **Televisie.** De eigenaar doet tv-werk wél: installeren, aansluiten, instellen en ophangen. Tv-reparatie doet hij niet. Zo bevestigd op 6 dec 2026, en dat vervangt "geen TV" van 21 nov. TV blijft dus op de site (`/diensten/tv-installatie` en de stadsteksten), maar zonder reparatiebeloftes. De TV-groep in Ads staat sinds 21 nov stil. Of die terug mag, is een open besluit.
- **Abonnementen.** "Geen abonnement" is juist een verkoopargument.

## Prijs (consumentenprijs, incl. btw)
- €14,50 per kwartier, minimaal 3 kwartier.
- €12,50 voorrijkosten in heel Zuid-Holland.
- Een bezoek van 3 kwartier kost dus €56 all-in. De site noemt dat totaal bewust niet op de tarievenkaart (besluit eigenaar).
- Betalen achteraf: pin, contant of Tikkie.
- Lukt het niet, dan betaalt de klant alleen de tijd van de diagnose (`NO_FIX_PROMISE`).

## Geld en capaciteit
- **Marge:** ongeveer €52-55 per klus. Er zijn geen loonkosten, want de eigenaar doet de klussen zelf.
- **Doel (9 nov 2026):** fulltime, dat is ongeveer 6-7 klussen per dag, "zoveel mogelijk klanten met lage kosten".
- **Plafond van Google Ads:** ongeveer 3,5 klus per dag, zelfs bij de hele veiling. Daarboven wordt elke extra klik duurder dan hij oplevert. Groei daarboven moet komen uit het Bedrijfsprofiel, organisch zoekverkeer, terugkerende klanten en doorverwijzing.
- **Juiste maatstaf:** netto euro per gewerkt uur, niet alleen de kosten per aanvraag.
- **Verlenging:** een vierde kwartier (€14,50) is bijna volledig winst.

## Kanalen
- **Google Ads:** campagne "CHZH Zoeken 2026" (id 24221410009), Manual CPC, €60 per dag, ongeveer 650 exact-zoekwoorden in ongeveer 100 stadsgroepen. Details staan bij de ads-specialist en in `kennis/meting.md`.
- **Organisch:** in november 2026 gemiddeld positie ±19 en ongeveer 200 klikken per kwartaal, stijgend. De zwakte: veel pagina's, weinig diepgang, en stadspagina's die sterk op elkaar lijken.
- **Google Bedrijfsprofiel:** bestaat (`BUSINESS.GBP_URL`). Aantal Google-reviews: **onbekend**. "31 reviews, 4,7" had geen bron en is waarschijnlijk een Trustpilot-score. Volgens de SEO-specialist (6 dec) toont het profiel publiek geen sterren, en is de hoofdcategorie "Computerreparatie". De eigenaar kijkt het na (open besluit 11). Het profiel wordt niet gemeten en nauwelijks gebruikt.
- **Trustpilot NL:** 53 reviews, score 4,8 (6 dec 2026).
- **Trustpilot:** 4,8 over 52 beoordelingen (3 dec 2026), "Uitstekend". Een widget met de score kan niet op het gratis plan.
- **Tweede site:** `computergemakaanhuis.nl` is van hetzelfde bedrijf, oud, en staat nog live. Dat is een open besluit (doorsturen of offline halen).

## Techniek
- Next.js 16 op Vercel. De code staat in deze repository.
- Meting: Google Ads-tag AW-16733341823, Consent Mode (advanced) met url_passthrough. `ads_data_redaction` staat op false.
- Er is geen database: aanvragen komen alleen per mail binnen.
