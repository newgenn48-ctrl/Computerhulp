# Hercontrole computerhulpzh.nl, 4 december 2026

Een dag na de audit van 3 december en na de deploy van commit `6b6196d`. Alles is gemeten op de **live** site. Er is niets aan de code veranderd.

Ik gebruik dezelfde categorieën, gewichten en ID's als in `site-audit-2026-12-03.md`. Zo is elke verandering terug te vinden. Een nieuw probleem krijgt het label **NIEUW**.

Bewijsniveaus:
- **GEMETEN**: met een tool of meting die ik zelf heb gedaan.
- **GEOBSERVEERD**: zelf gezien in de code of op de pagina.
- **AFGELEID**: een inschatting op basis van beperkte informatie.

## A. Samenvatting

**Totaalscore: 88 van 100** (was 85).

**Productieklaar: nee, om dezelfde reden als gisteren.** Google Analytics en Google Ads krijgen al een melding voordat de bezoeker toestemming geeft (K-01). Daarbij wordt geen cookie gezet. Dit is een bewuste keuze van de eigenaar, maar de privacyverklaring zegt nog steeds het omgekeerde (K-03).

Wat sinds gisteren beter is:
- De pakketten met lekken zijn bijgewerkt. Er zijn 0 high- en 0 critical-meldingen.
- Het offerteformulier stuurt alles mee wat de klant invult.
- Oude blog-URL's sturen door naar de homepage.
- De cookiemelding stuurt de bezoeker niet meer naar "accepteren".
- De dienstensectie op de telefoon is ongeveer half zo lang.
- De dubbele keukentafelfoto is weg.

Wat de score nog omlaag trekt:
- **Juridisch** (K-01, K-03, K-04, K-05). Deze punten vragen een beslissing of tekst van de eigenaar.
- **Het aanbod.** Tv staat nog op 8 plekken en in 28 stadsteksten (A-01).
- **Stadspagina's** die sterk op elkaar lijken (C-02, E-01). Dat is onveranderd.

**Nieuw gevonden, alle drie klein en zonder beslissing van de eigenaar op te lossen:**
1. **De herofoto op de telefoon laadt te laat (H-01).** Het is de grootste afbeelding in beeld. Toch wordt hij "lui" geladen, met lage prioriteit. Op trage 4G staat hij pas na 3,8 s in beeld; de norm is 2,5 s.
2. **De 404-pagina geeft een React-fout (D-08).** De broodkruimel toont op de server "_not found" en in de browser "Bestaat niet".
3. **Bij tekst op 200% loopt de belbalk onderaan buiten het scherm (I-02).** Dat gebeurt op bijna elke pagina.

## B. Wat ik heb gecontroleerd

- **Crawl:** alle 141 URL's uit de sitemap. Per pagina: status, titel, beschrijving, H1, canonical, robots, JSON-LD, og:image, alt-teksten, interne links en aantal woorden. Plus overlap tussen stadspagina's (Jaccard op reeksen van 5 woorden).
- **Losse URL's:** redirects, de 404-pagina, de pagina's op noindex en de beveiligingsheaders.
- **Lighthouse (mobiel):** de homepage, `/computerhulp-aan-huis-den-haag` en `/diensten/wifi-internet-hulp`.
- **Laadtrace:** de homepage met trage 4G en een 4× vertraagde processor.
- **Meting zonder toestemming:** in een schoon profiel, zonder keuze in de cookiemelding.
- **Breedte:** 19 pagina's op 320 px met normale tekst, en op 360 px met tekst op 200%.
- **Code:** `npm audit`, en per open punt een zoekactie in de code.

**Niet getest:**
- velddata van echte bezoekers (CrUX heeft geen gegevens voor deze site);
- echte inzendingen van formulieren;
- Safari en Firefox;
- Search Console en het Bedrijfsprofiel.

## C. Scores

| Categorie | 3 dec | 4 dec | Toelichting |
|---|---|---|---|
| A. Content & homepage | 63 | 75 | Reparatiebeloftes, "geen verplichtingen" en onbewijsbare claims zijn weg; tv staat er nog |
| B. On-page SEO | 97 | 97 | Onveranderd: 0 dubbele titels of beschrijvingen, overal precies één H1 |
| C. Local SEO | 86 | 86 | Overlap van stadspagina's onveranderd; geen zichtbare link naar Google |
| D. Technische SEO | 87 | 90 | Oude URL's sturen door, één bedrijfsentiteit; nieuw: React-fout op de 404 |
| E. Architectuur | 88 | 88 | Nog steeds twee pagina's per stad |
| F. UX/UI | 94 | 96 | Ritme, tijdlijn, plaatstegels en diepte; dubbele foto weg |
| G. Mobiel | 92 | 94 | Dienstensectie is ongeveer half zo lang |
| H. Performance | 100 | 92 | Strengere meting dan gisteren: LCP 3,8 s op trage 4G door de lui geladen herofoto |
| I. Toegankelijkheid | 96 | 96 | Lighthouse 100; header is opgelost, maar de belbalk loopt over bij 200% |
| J. Functionaliteit | 80 | 90 | Offerteformulier en mails werken; rate limit en postcode-route staan nog open |
| K. Security & juridisch | 33 | 45 | Pakketten, cookiemelding en CSP verbeterd; toestemming, privacyverklaring, adres en herroeping staan open |
| L. Codekwaliteit | 98 | 98 | Dode routes en mailer weg; `.env.example` ontbreekt nog |
| M. Conversie & meting | 98 | 98 | Onveranderd |

**Over H.** Gisteren mat Lighthouse alleen in het lab, zonder trage verbinding. Vandaag is ook met een vertraagde verbinding gemeten. Daardoor valt de trage herofoto nu op. Die zat er gisteren ook al; het is geen achteruitgang.

**Berekening** (zelfde gewichten als op 3 december):

| Categorie | Score × gewicht |
|---|---|
| A | 75 × 10 = 750 |
| B | 97 × 9 = 873 |
| C | 86 × 10 = 860 |
| D | 90 × 9 = 810 |
| E | 88 × 5 = 440 |
| F | 96 × 7 = 672 |
| G | 94 × 8 = 752 |
| H | 92 × 8 = 736 |
| I | 96 × 7 = 672 |
| J | 90 × 8 = 720 |
| K | 45 × 7 = 315 |
| L | 98 × 3 = 294 |
| M | 98 × 9 = 882 |
| **Totaal** | **8.776 / 100 = 87,8** |

## D. Status van de bevindingen van 3 december

| ID | Was | Nu | Bewijs |
|---|---|---|---|
| K-01 Meting vóór toestemming | Critical | **Open, bewuste keuze** | GEMETEN: zonder keuze gaan `g/collect` (gcs=G100) en `ccm/collect` uit; `document.cookie` is leeg |
| K-02 Pakketten met lekken | High | **Opgelost** | `npm audit --omit=dev`: 3 moderate (glob/minimatch, alleen tijdens het bouwen), 0 high, 0 critical |
| K-03 Privacyverklaring | High | **Open** | Nog "Laatst bijgewerkt: 14 februari 2026"; noemt geen Vercel, VS, gclid, rechtsgrond of het niet-afgemaakte formulier |
| K-04 Vestigingsadres | High | **Open** | Geen postcode in footer, voorwaarden of privacyverklaring |
| K-05 Herroepingsrecht | High | **Open** | 0 keer "herroep" of "bedenktijd" in `/voorwaarden` |
| K-06 Cookiemelding stuurt | Medium | **Opgelost** | Twee gelijke knoppen, doel in de tekst, knop in de footer |
| K-07 CSP | Medium | **Deels** | Live geen `unsafe-eval` en Referrer-Policy strikt; `unsafe-inline` blijft (nonce staat open) |
| A-01 Tv aangeboden | High | **Open (eigenaar: nog niet)** | `/diensten/tv-installatie` geeft 200; 8 bestanden linken ernaar; 28 keer smart-tv/televisie in de stadsteksten |
| A-02 Reparaties beloofd | High | **Opgelost** | Geen "we vervangen/repareren" meer in de code |
| A-03 Onbewijsbare claims | Medium | **Opgelost** | |
| A-04 "Adam" niet voorgesteld | Medium | **Open** | Geen pagina noemt Adam |
| A-05 "Geen verplichtingen" | Medium | **Opgelost** | |
| A-06 Websitepagina's | Medium | **Open** | `/website-laten-maken` en `/offerte-aanvragen` geven 200, op noindex |
| A-07 Jargon | Low | **Open** | Standaardtitel "IT-Problemen Snel Opgelost" (`app/layout.tsx:13`), "fixen" (`ServicesSection.tsx:52`) |
| B-01 Logo als og:image | Low | **Open** | GEMETEN: computerhulp-senioren, computercursus-ouderen, smartphone-hulp-aan-huis |
| B-02 Lege alt op kaartfoto's | Low | **Open** | 125 pagina's; voor toegankelijkheid geen fout, want de linktekst noemt de dienst |
| C-01 Geen link naar Google | Medium | **Open** | `GBP_URL` staat alleen in de schema-markup |
| C-02 Stadspagina's lijken op elkaar | High | **Open** | GEMETEN: computerhulp 0,53–0,63 (gem. 0,57); student 0,62–0,72 (gem. 0,66) |
| D-01 Oude blog-URL's | Medium | **Opgelost** | GEMETEN: `/index.php/2025/08/07/hello-world` → 308 → `/` |
| D-02 Tweede bedrijfsentiteit | Medium | **Opgelost** | |
| D-03 Auteur zonder @id | Low | **Open** | `app/kennisbank/[slug]/page.tsx:110` |
| D-05 Twee robots-tags op de 404 | Low | **Open** | GEMETEN: `noindex` én `index, follow` |
| D-06 www in twee stappen | Low | **Open** | GEMETEN: http://www → https://www → https:// |
| E-01 Twee pagina's per stad | High | **Open** | GEMETEN: overlap per stad 0,46–0,49 |
| F-03 Dubbele keukentafelfoto | Low | **Opgelost** | Homepage, hub, regio- en computerhulp-stadspagina's tonen een andere foto |
| G-01 Dienstensectie te lang | Medium | **Opgelost** | Twee kaarten naast elkaar, zonder beschrijving |
| G-02 Carrousel alleen vegen | Low | **Open** | De pijlen staan alleen op desktop (`TestimonialsCarousel.tsx:113-136`) |
| I-01 Header bij 200% | Medium | **Opgelost voor de header**; zie I-02 | |
| J-01 Offerteformulier | High | **Opgelost** | |
| J-02 Offertemails | Medium | **Opgelost** | |
| J-03 Rate limit | Medium | **Deels** | Klantmail alleen met token; de teller staat nog per server-instantie |
| J-05 Postcode-proxy | Low | **Open** | `/api/postcode-lookup` bestaat (400 zonder parameters) |
| L-02 Geen `.env.example` | Low | **Open** | |
| M-01 Dubbeltelling | Low | **Open** | `transaction_id` is `Date.now()`, dus elke klik is uniek |

## E. Nieuwe bevindingen

**H-01: De herofoto op de telefoon laadt te laat** (Medium) — NIEUW
- **Locatie:** `components/sections/Hero.tsx:225-232`. De `<Image>` voor `imageLooseMobile` heeft geen `priority`.
- **Bewijs (GEMETEN):** laadtrace van de homepage op trage 4G met 4× vertraagde processor.
  - LCP is 3.771 ms. Het LCP-element is `img.hero-photo-loose` (`hero-tafel-los.webp`).
  - De browser vraagt de foto pas op 2.273 ms aan. Hij staat op `loading=lazy` met lage prioriteit.
  - De foto is 1200 px breed geladen voor een weergave van 380 px.
- **Impact:** op de telefoon is dit de eerste foto die een bezoeker ziet, en het is ook de LCP waar Google op meet. Dit speelt op elke pagina met een losse herofoto: home, de hubs, de regio- en stadspagina's.
- **Oplossing:**
  - `priority` (of `fetchPriority="high"` zonder lazy) op de losse foto;
  - `sizes="(max-width: 767px) calc(100vw - 32px), 1px"`.

  Op de computer is deze foto verborgen, dus daar kost het niets.
- **Inspanning:** S.

**D-08: React-fout en "_not found" op de 404-pagina** (Medium) — NIEUW
- **Locatie:** `components/Breadcrumb.tsx`.
- **Bewijs (GEMETEN):**
  - De server stuurt de broodkruimel "Home › _not found", omdat de 404 is gebouwd onder `/_not-found`.
  - De browser maakt er "Home › Bestaat niet" van. Dat geeft `Minified React error #418` in de console.
  - Wie geen JavaScript draait, zoals een crawler of een voorleesprogramma vóór het laden, ziet "_not found".
- **Oplossing:** toon de broodkruimel alleen op bekende routes (een lijst met toegestane voorvoegsels in plaats van een lijst met uitzonderingen). Dan zijn server en browser het op de 404 eens: geen broodkruimel.
- **Inspanning:** S.

**I-02: Bij tekst op 200% past de belbalk onderaan niet meer** (Medium) — NIEUW, restant van I-01
- **Bewijs (GEMETEN):** op 360 px met tekst op 200%. De afspraak- en WhatsApp-knop van `StickyMobileBar` steken tot 440–552 px uit. Daardoor wordt de pagina breder dan het scherm (345 px):

  | Pagina | Paginabreedte |
  |---|---|
  | / | 428 px |
  | /faq | 504 px |
  | /contact | 483 px |
  | /privacy | 430 px |

  Andere boosdoeners bij 200%:
  - de openingstijden op /contact (`whitespace-nowrap`);
  - de plaatstegels op /locaties (367 px);
  - de kaarten op /waarom-ons (401 px);
  - het prijsblok op de stadspagina's (400 px).
- **Normale tekst:** alle 19 gemeten pagina's passen op 320 px.
- **Oplossing:** laat in de belbalk bij grote tekst alleen "Bel" staan, en zet de andere twee knoppen eronder. Of laat de rij afbreken. Haal `whitespace-nowrap` weg bij de openingstijden.
- **Inspanning:** S.

**A-08: De 404-pagina wijkt af van de huisstijl** (Low) — NIEUW
- **Locatie:** `app/not-found.tsx`.
- **Bewijs (GEOBSERVEERD):**
  - De belknop toont alleen het nummer, zonder "Bel" ervoor. Dat wijkt af van de vaste regel "Bel 085-8002006".
  - De pagina gebruikt nog de oude kaartstijl (`shadow-xl`, `rounded-3xl`) in plaats van een paneel.
- **Oplossing:** "Bel 085-8002006", en `.panel`.
- **Inspanning:** S.

**M-03: Negen belknoppen op de homepage** (Low) — NIEUW, ter overweging
- **Bewijs (GEMETEN):** 9 `tel:`-links in de live HTML: header, hero, stappen, FAQ-kaart, de blauwe afsluitband, footer en de vaste knoppen. De afsluitband komt direct na de FAQ-kaart, en die vraagt al om te bellen.
- **Oplossing:** de blauwe afsluitband op de homepage weghalen. Dit is een keuze van de eigenaar.

## F. Wat goed is (GEMETEN)

- **Crawl:** alle 141 sitemap-URL's geven 200.
  - Er zijn 0 dubbele titels en 0 dubbele beschrijvingen.
  - Elke titel en beschrijving heeft een goede lengte.
  - Elke pagina heeft precies één H1 en een canonical naar zichzelf.
  - Er staan geen pagina's op noindex in de sitemap.
  - De JSON-LD is overal geldig, er zijn 0 wezen en 0 kapotte interne links.
- **Lighthouse mobiel:** 100 voor toegankelijkheid, best practices, SEO en agentic browsing, op alle drie de sjablonen.
- **CLS:** 0,00.
- **Beveiligingsheaders:**
  - HSTS met includeSubDomains;
  - nosniff, SAMEORIGIN;
  - een strikte Referrer-Policy en een Permissions-Policy;
  - geen `unsafe-eval`.
- **Cookies:** zonder toestemming wordt er geen enkele cookie gezet.

## G. Verbeterplan

**Zonder beslissing van de eigenaar** (samen ongeveer een halve dag):
1. H-01: `priority` en een kleinere `sizes` op de losse herofoto.
2. D-08 en D-05: broodkruimel alleen op bekende routes, en één robots-tag op de 404.
3. I-02: belbalk en `/contact` laten afbreken bij grote tekst; tegels op /locaties en /waarom-ons laten krimpen.
4. A-08: de 404 in de huisstijl, met "Bel 085-8002006".
5. B-01: de dienstfoto als og:image op de drie dienstpagina's.
6. A-07: standaardtitel en "fixen" in gewone taal.
7. G-02: pijlen voor de reviews ook op de telefoon.
8. C-01: "Bekijk ons op Google" in de footer en op /contact. `GBP_URL` bestaat al.
9. J-05, L-02 en D-03: postcode-route weg, `.env.example` erbij, auteur met @id.

**Met een beslissing of gegevens van de eigenaar:**
1. **K-01 en K-03:** de meting blijft zoals hij is. Dan moet de privacyverklaring het eerlijk zeggen. Ik kan de tekst schrijven; de eigenaar keurt goed.
2. **K-04:** welk vestigingsadres mag op de site?
3. **K-05:** het herroepingsrecht met een modelformulier in de voorwaarden. Ik kan een concept maken.
4. **A-01:** tv eruit (308 naar /diensten) zodra de eigenaar dat wil.
5. **A-06:** de websitepagina's weg of naar een eigen domein.
6. **A-04:** "Wie komt er bij u thuis?", met naam en foto van Adam.
7. **M-03:** de blauwe afsluitband op de homepage, ja of nee.
8. **C-02 en E-01:** de stadspagina's. Begin bij de steden met de meeste vertoningen in Search Console.

## H. Opgelost na de hercontrole (zelfde dag, lokaal gebouwd en gemeten, nog niet live)

Alle negen punten uit "Zonder beslissing van de eigenaar" zijn doorgevoerd:

| ID | Wat er is gedaan | Gecontroleerd |
|---|---|---|
| H-01 | Losse herofoto `loading="eager"`, `fetchPriority="high"`, `sizes` naar de echte breedte | Attributen in de HTML. LCP zelf niet opnieuw gemeten: dat kan pas live |
| D-08 | Breadcrumb met een lijst van toegestane pagina's | Geen "_not found" in de HTML, geen React #418 in de console |
| D-05 | 404 heeft `robots: noindex, follow` | Twee tags blijven (Next.js voegt er zelf één toe), maar ze zeggen nu allebei noindex |
| I-02 | Zie hieronder | 20 pagina's: 320px normaal en 360px op 200% passen allemaal |
| A-08 | 404 als paneel, "Bel 085-8002006", populaire links van 44px | Schermafbeelding |
| B-01 | `OG_IMAGE` op de drie dienstpagina's met het logo | og:image in de HTML |
| A-07 | Standaardtitel "Computerhulp aan huis"; "Wij fixen het" weg | |
| G-02 | Pijlknoppen van 44px met "2 van 8" op telefoon en tablet | Klik getest |
| C-01 | "Bekijk ons op Google" in de footer en op /contact | |
| J-05, L-02, D-03 | Postcode-route weg (404), `.env.example`, auteur als `@id` | |

**I-02 werd groter dan gedacht.** Bij tekst op 200% liepen niet alleen de belbalk maar ook koppen, kaarten, plaatstegels en prijsblokken buiten het scherm. Een globale regel (`overflow-wrap: anywhere` op `body`) brak bij normale tekst tabelkoppen en prijzen; die is daarom NIET gebruikt. Wat er wel in staat:
- `anywhere` alleen op koppen, alinea's en lijstitems, onder 640px;
- `.grid-schaal`: twee kolommen bij normale tekst, één bij 200% (diensten, plaatstegels, steden);
- `.icoon-rij` en `.benefit-card`: de tekst schuift onder het icoon bij grote tekst;
- de belbalk breekt af naar twee rijen;
- de prijs op /tarieven is op de telefoon een maat kleiner.

**Bestaande fouten bij normale tekst, ontdekt tijdens het meten:**
- "Computerhulp" (105px) paste niet in de plaatstegels op 320 en 360px;
- "€14,50" op /tarieven stak op 320px 41px in de binnenrand.

Beide zijn opgelost.
