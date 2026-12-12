# Vindbaarheid zonder advertenties: overzicht op hoofdlijnen (6 dec 2026, na `b1f4675`)

Door: SEO- en lokaal specialist. Alleen gelezen en gemeten. Ik heb niets veranderd.
Bronnen: de live site (alle 141 URL's uit de sitemap opgehaald), de code, en Search Console via Windsor (property `https://computerhulpzh.nl/`; let op: in de connector zit nog een tweede site).
Nieuw ten opzichte van `2026-12-06-seo.md` staat **vet**.

## Scorekaart

| Onderdeel | Oordeel | Bewijs |
|---|---|---|
| Organisch verkeer | slecht | 14 klikken in 23 nov-4 dec, gemiddelde positie 32,5. Voor half november was dat ±18 per week op positie ±17. |
| Indexering | matig | 71 van de 141 URL's kregen vertoningen in 30 dagen: computerhulp-steden 25/51, student-steden 15/51. Dat is een benadering, want het indexrapport zelf kan ik niet lezen. |
| Robots, sitemap, canonicals | goed | robots.txt staat alles toe (behalve /api en /admin). Alle 141 sitemap-URL's geven 200 en `index, follow` en hebben een canonical naar zichzelf. www en http sturen met één 308 door. |
| Verwijderde diensten | goed | **Ze staan niet meer in de sitemap. Geen van de 141 pagina's linkt ernaar, en `/website-laten-maken` stuurt met een 308 door naar `/diensten`.** Restjes zonder SEO-gevolg: een knop naar `/website-laten-maken` op `/offerte-bevestiging` (die pagina staat op noindex) en de alt-tekst "slimme thermostaat" op `/diensten/smart-home-domotica`. |
| Stadspagina's en overlap | slecht | **Opnieuw gemeten (zinsdelen van 5 woorden): computerhulp-steden 74% gelijk (71-79%), student-steden 82% (79-85%), computerhulp tegenover student in dezelfde stad 68%.** |
| Dienstpagina's | matig | `/diensten/tv-installatie` is de tweede organische pagina (7 klikken in 30 dagen). Andere dienstpagina's staan op positie 25-77. |
| Interne links | matig | Elke sitemap-pagina krijgt links. Maar de kennisbankstukken krijgen maar 5 links, terwijl `/tarieven` er 141 krijgt. |
| Structured data | goed | Elke pagina verwijst naar één `@id` `#localbusiness`. De stad staat in de Service. Geen eigen sterrenscore. |
| Bedrijfsprofiel | slecht | Publiek geen sterren en geen reviews zichtbaar. Hoofdcategorie "Computerreparatie" (GEOBSERVEERD op 6 dec). Er wordt niets gemeten. |
| Oude site | slecht | **`computergemakaanhuis.nl` geeft nog steeds 200.** De 301 (V-8) staat nog niet; die moet de eigenaar zelf bij zijn host zetten. |

## De 3 grootste hefbomen, op volgorde

1. **Bedrijfsprofiel en Google-reviews.** Kijk in het profiel hoeveel reviews er zijn. Zet de hoofdcategorie op "Computerondersteuning en -services" en haal "Reparatieservice" weg. Vraag na elke klus om een review: aan iedereen, zonder beloning.
   - Schatting: +8 tot +25 klussen per maand na 3-6 maanden. Zekerheid: laag. (AFGELEID)
   - Mag in de bevriezing? **Ja.** Het profiel is geen onderdeel van de site.
   - Let op: de eigenaar zei op 6 dec "nee" tegen het nakijken van het profiel. Vraag het opnieuw, met dit getal erbij.
2. **Kennisbank en dienstpagina's sterker maken.** Het gaat om `wifi-valt-weg` (positie 5,4), `geen-toegang-tot-de-mail` (10,9), `email-hulp` (13,6) en `tv-installatie`. Geef ze meer interne links. Maak ze sterker als probleempagina: uitleg tot het punt dat iemand belt, nooit een stappenplan. Bouw één pagina "voor uw vader of moeder".
   - Schatting: +1 tot +4 klussen per maand. Zekerheid: laag. (AFGELEID)
   - Mag in de bevriezing? **Ja.** Kennisbank en `/diensten/*` zijn geen landingspagina's. Pas alleen geen gedeelde component aan (Header, Footer, ServicesSection).
   - **Correctie op het rapport van vanochtend:** `tv-installatie` niet doorsturen. Tv-werk hoort sinds 6 dec bij het aanbod.
3. **De stadspagina's opschonen.**
   - Eerst de ±32 student-stadspagina's zonder vertoningen op `noindex, follow` en uit de sitemap (open besluit 8).
   - Daarna de tien grootste computerhulp-steden echte eigen inhoud geven, één stad per keer.
   - Schatting: +3 tot +10 klussen per maand na 3-6 maanden. Zekerheid: laag. Het herstel na de core update van november is onzeker. (AFGELEID)
   - Mag in de bevriezing? **De inhoud niet:** dat raakt `/computerhulp-aan-huis-*`, `cityContent.ts` en de template. Dus pas na 3 jan 2027. `noindex` is onzichtbaar voor de bezoeker, maar het zit wel in de bevroren pagina's. Dat mag alleen als de eigenaar het uitdrukkelijk goedkeurt. Anders na 3 jan.

Ook doen, maar klein: de 301 van de oude site (eigenaar, ±1 uur, mag nu). Schatting: 0 tot +2 klussen. Vooral minder risico.

## Wat niet te doen
- Geen nieuwe stadspagina's, en de URL's niet nesten zoals Computerredder doet (102 redirects, onzeker effect).
- Geen pagina's op "student aan huis kosten" of op steden buiten Zuid-Holland. Dat is de merknaam van een concurrent of ons gebied niet: duizenden vertoningen en 0 klikken.
- Geen `LocalBusiness` per pagina en geen eigen sterren-markup.
- Geen reviews kopen, geen beloning voor een review en niet alleen tevreden klanten vragen.
- Nu niets aan de herozin of de stadsteksten veranderen. V-16 wacht tot januari.
- Niet reageren op de reparatietermen (±800 vertoningen). Dat werk doen we niet.

## Samenvatting (max 150 woorden)
De techniek is in orde: robots, sitemap, canonicals, redirects en één bedrijfsentiteit. De verwijderde diensten zijn netjes weg. Ze staan niet in de sitemap, geen pagina linkt ernaar en de oude URL stuurt met een 308 door. Het probleem zit in de inhoud en het vertrouwen. De stadspagina's zijn voor 74-82% gelijk. Maar 71 van de 141 URL's krijgen vertoningen. Organisch staat nog op ±7 klikken per week, positie 32. Het Bedrijfsprofiel toont geen sterren en heeft de categorie "Computerreparatie". De oude site staat nog live.

De grootste hefboom is het Bedrijfsprofiel met reviews. Dat mag nu, maar de eigenaar moet "nee" opnieuw overwegen. Daarna komen de kennisbank- en dienstpagina's; die mogen nu. Daarna de stadspagina's: noindex voor studentpagina's zonder vertoningen en unieke inhoud. Die inhoud mag pas na 3 januari. `tv-installatie` niet doorsturen: tv hoort nu bij het aanbod.
