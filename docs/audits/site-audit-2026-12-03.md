# Audit computerhulpzh.nl, 3 december 2026

Ik heb alleen gelezen en gemeten. Er is niets aan de code veranderd.

Bewijsniveaus:
- **GEMETEN**: met een tool of meting die ik zelf heb gedaan.
- **GEOBSERVEERD**: zelf gezien in de code of op de pagina.
- **AFGELEID**: een inschatting op basis van beperkte informatie.

> **Bijgewerkt 3 december, na de audit.** De volgende punten zijn opgelost in de werkkopie. Ze zijn nog niet gecommit of gedeployd.
>
> - **K-02:** next 16.5.0 en nodemailer 10.6.3 geïnstalleerd, sharp bijgewerkt, `npm audit fix` gedraaid. Er blijven 3 moderate-meldingen over (glob/minimatch via Tailwind, alleen tijdens het bouwen) en 0 high of critical.
> - **A-02:** reparatie- en vervangbeloftes verwijderd van de laptoppagina, de printer-FAQ en `/diensten`.
> - **A-05:** "Geen verplichtingen" vervangen door "Afzeggen is gratis tot 24 uur van tevoren", of geschrapt.
> - **D-02:** `#organization` weggehaald. De publisher wijst nu naar de LocalBusiness, het logo is een ImageObject van 360×142, en over-ons is een AboutPage.
> - **K-06:** twee gelijke knoppen, het doel ("Cookies voor advertenties van Google") in de tekst, en een knop "Cookie-instellingen" in de footer die de melding opnieuw opent.
>
> Gecontroleerd met tsc, eslint en jest (57/57), een build van 155 pagina's, en een meting op 360×640. Daar eindigt "Afspraak maken" op 523 px en begint de melding op 550 px.
>
> **Tweede ronde, 3 december.** Ook dit staat alleen in de werkkopie.
>
> - **J-01:** het offerteformulier stuurt nu alle velden mee. Opleverdatum, budget en technologie gaan als leesbare tekst. Bedrijfsnaam, functionaliteiten en opmerkingen komen samen in `beschrijving`. Gecontroleerd door het verzoek af te vangen, zonder een echte mail. De typelabels in de mail sluiten nu aan op het formulier.
> - **J-02:** de onderwerpregel van de klantbevestiging toonde letterlijk `${BUSINESS.NAME}`. Dat is opgelost.
> - **D-01:** `/2025/08/07/x` stuurt nu ook door naar `/`. Lokaal gemeten: 308. Live staat nog een oudere versie, met een 404.
> - **A-03:**
>   - "HBO-opgeleide studenten" is vervangen door "IT-studenten uit de regio" (10 pagina's).
>   - "7 van de 10" en "dagelijks" zijn weg, net als "Klanten uit Delft, Rotterdam…" en "alle merken en modellen".
>   - De inwonertallen worden naar beneden afgerond. Rotterdam is niet meer "meer dan 700.000".
> - **J-03 (deel):** de klantbevestiging gaat alleen uit bij een geldig token uit stap 1. Een gedeelde rate limit (Vercel KV of Upstash) staat nog open.
> - **K-07 (deel):**
>   - `'unsafe-eval'` is weg in productie. Met toestemming gaan GA4, de Ads-tags en ccm/collect nog steeds uit, zonder CSP-blokkades.
>   - De Referrer-Policy is nu `strict-origin-when-cross-origin`.
>   - Een CSP met nonce staat nog open.
> - **I-01 (deel):**
>   - De mobiele headerknoppen zijn nu vast 44×44 px.
>   - Koppen breken lange woorden af.
>   - Een grid zonder kolom voor de telefoon krijgt standaard één kolom die mag krimpen.
>   - Panelen en knoppen hebben zijmarges in px. Bij normale tekst zijn dat dezelfde maten.
>   - Gemeten op 360 px met tekst op 200%: de homepage ging van 494 naar 380 px breed, de stadspagina van 464 naar 400. `/tarieven` en `/afspraak-maken` passen precies.
>   - Nog over: `/contact` (483, door `whitespace-nowrap` op de openingstijden) en kaartjes met een icoon en rem-padding (+7 tot 40 px). Bij normale tekst passen alle 12 gemeten pagina's op 320 px.
>
> K-01, K-03, K-04, K-05, A-01, A-06 en de rest staan nog open.

## A. Samenvatting

**Totaalscore: 85 van 100.**

**Productieklaar: nee.** Er is één Critical-bevinding (K-01). Google Analytics en de Ads-meting sturen al gegevens naar Google voordat de bezoeker toestemming geeft. De beoordelingsregels noemen "tracking zonder toestemming" letterlijk als voorbeeld van Critical. De privacyverklaring zegt bovendien het omgekeerde.

Aanvaardt de eigenaar dit risico bewust en zet hij het eerlijk in de privacyverklaring? Dan wordt het oordeel "ja, onder voorwaarden". Er blijven dan wel meer dan drie High-bevindingen over.

De techniek en de SEO-basis zijn sterk:
- alle 141 van de 141 URL's in de sitemap geven status 200;
- er zijn 0 dubbele titels en 0 kapotte links;
- typecheck, lint en 57 tests slagen;
- Lighthouse geeft 100 voor toegankelijkheid.

Het zwakke deel is wat de site belooft en vastlegt:
- tv en reparaties worden aangeboden, maar de eigenaar doet ze niet;
- de privacyverklaring is verouderd;
- er staat geen vestigingsadres op de site;
- de voorwaarden noemen een annuleringsboete, terwijl de site "geen verplichtingen" belooft;
- Next.js en nodemailer zijn verouderd en hebben bekende lekken.

**Drie belangrijkste acties:**
1. Besluiten hoe de site met toestemming omgaat, en de privacyverklaring daarop aanpassen (K-01, K-03).
2. Next.js en nodemailer bijwerken (K-02).
3. Tv en reparaties overal van de site halen (A-01, A-02).

## B. Context en reikwijdte

### Bedrijf
- **Naam en diensten:** Computerhulp Zuid-Holland. Hulp aan huis bij computer, telefoon en wifi.
- **Doelgroep:** particulieren, vooral senioren.
- **Werkgebied:** Zuid-Holland, 51 gemeenten.
- **Rechtsvorm:** eenmanszaak, KvK 91310318.
- **Wie de bezoeken doet:** de eigenaar, Adam (AFGELEID uit de reviews).
- **Primaire conversie:** bellen. Daarna het afspraakformulier en WhatsApp.
- **Taal:** Nederlands.
- **Domein:** https://computerhulpzh.nl (uit `BUSINESS.URL`, de sitemap en `next.config.js`).

### Techniek
- **Framework:** Next.js 16.1.1 met de app router. Statische pagina's plus API-routes, op Vercel.
- **Opmaak:** React 19 en Tailwind 3.
- **Formulieren:** nodemailer via SMTP.
- **Meting:** gtag met Google Ads en GA4 (Consent Mode v2), plus Vercel Analytics en Speed Insights.

### Wat ik heb gecontroleerd
- **Volledige crawl:** de 141 URL's uit de sitemap plus 5 andere pagina's. Zowel lokaal (werkkopie, productiebuild op poort 3100) als live.
- **Schermbreedtes:** 320, 360, 390, 430, 768, 1024, 1440 en 1920 px, op 21 pagina's.
- **Broncode:** alle formulieren, API-routes, de toestemmingscode en de juridische pagina's.

### Gebruikte tools
- curl en zelfgeschreven Node-crawlscripts.
- `tsc`, `eslint`, `jest` en `npm audit`.
- Lighthouse via chrome-devtools (eerder vandaag).
- De ingebouwde browser, voor de netwerkmeting zonder toestemming en de breedtemetingen.

### Werkkopie en live verschillen
In de werkkopie staan ongeveer 60 wijzigingen die nog niet zijn gecommit. Live draait de versie van ongeveer 26 november. Waar dat verschil uitmaakt, staat het bij de bevinding.

### Niet getest
- **Velddata (CrUX):** het daglimiet van de PageSpeed API was bereikt.
- **Search Console, GA4 en het Bedrijfsprofiel:** ik had geen toegang.
- **Of inzendingen echt aankomen:** ik heb geen testinzending gedaan.
- **Safari en Firefox.**
- **Testverzoeken naar de lokale formulierroutes:** geweigerd door de permissiecontrole.

## C. Scores

| Categorie | Score | Crit | High | Med | Low | Toelichting |
|---|---|---|---|---|---|---|
| A. Content & homepage | 63 | 0 | 2 | 4 | 1 | Tv en reparatie aangeboden die niet geleverd worden; claims die niet te bewijzen zijn |
| B. On-page SEO | 97 | 0 | 0 | 0 | 3 | Titels, beschrijvingen, H1 en Open Graph in orde |
| C. Local SEO | 86 | 0 | 1 | 1 | 0 | Naam, adres en telefoon kloppen overal; stadspagina's lijken te veel op elkaar |
| D. Technische SEO | 87 | 0 | 0 | 2 | 5 | Redirects, canonicals en sitemap in orde; twee bedrijfsentiteiten in de schema-markup |
| E. Architectuur | 88 | 0 | 1 | 0 | 2 | Twee pagina's per stad |
| F. UX/UI | 94 | 0 | 0 | 1 | 2 | Te veel varianten van dezelfde bouwsteen |
| G. Mobiel | 92 | 0 | 0 | 1 | 4 | Geen horizontale overloop; de dienstensectie is te lang |
| H. Performance | 100 | 0 | 0 | 0 | 0 | Labmeting goed; velddata niet getest |
| I. Toegankelijkheid | 96 | 0 | 0 | 1 | 0 | Bij tekst op 200% loopt de header over |
| J. Functionaliteit | 80 | 0 | 1 | 2 | 2 | Het offerteformulier verliest de tekst van de klant |
| K. Security & juridisch | 33 | 1 | 4 | 3 | 0 | Toestemming, privacyverklaring, adres, verouderde pakketten |
| L. Codekwaliteit | 98 | 0 | 0 | 0 | 2 | tsc, lint en tests zonder fouten |
| M. Conversie & meting | 98 | 0 | 0 | 0 | 2 | Belknop boven de vouw; meting zonder persoonsgegevens |

**Berekening.** De gewichten tellen samen op tot 100. De totaalscore is daarom de som van score × gewicht, gedeeld door 100.

| Categorie | Score × gewicht |
|---|---|
| A | 63 × 10 = 630 |
| B | 97 × 9 = 873 |
| C | 86 × 10 = 860 |
| D | 87 × 9 = 783 |
| E | 88 × 5 = 440 |
| F | 94 × 7 = 658 |
| G | 92 × 8 = 736 |
| H | 100 × 8 = 800 |
| I | 96 × 7 = 672 |
| J | 80 × 8 = 640 |
| K | 33 × 7 = 231 |
| L | 98 × 3 = 294 |
| M | 98 × 9 = 882 |
| **Totaal** | **8.499 / 100 = 85,0** |

## D. Bevindingen

### Critical

**K-01: Meting vóór toestemming**
- **Locatie:** `app/layout.tsx:122-123` (`ads_data_redaction:false`, `url_passthrough:true`) en `components/CookieConsent.tsx`.
- **Bewijs (GEMETEN):** in een schoon profiel op /tarieven, zonder keuze in de cookiebanner. `document.cookie` is leeg, maar deze verzoeken gaan toch al de deur uit:
  - `region1.google-analytics.com/g/collect?tid=G-HBG810CE11…gcs=G100`
  - `pagead2.googlesyndication.com/ccm/collect…en=page_view&dl=…`
  - Vercel Insights
- **Impact (juridisch):**
  - Art. 11.7a Telecommunicatiewet en EDPB-richtlijn 2/2023 rekenen ook uitlezen via scripts en pixels tot "toegang tot het apparaat".
  - Advertentiemeting valt niet onder de uitzondering voor analytische cookies.
  - Consent Mode "advanced" zit daarmee in een grijs gebied dat naar niet-conform neigt.
  - Er is nog geen Nederlandse uitspraak die specifiek hierover gaat. De kans op handhaving bij een eenmanszaak is laag.
- **Afweging:** dit is een bewuste keuze van de eigenaar. In "basic mode" verliest Google Ads de metingen zonder cookies. Onder de 700 kliks per week vult Google die ook niet aan met een schatting.
- **Oplossing (kies één):**
  - (a) Laad gtag pas na "Accepteren" (basic mode). Vercel Analytics mag blijven.
  - (b) Houd advanced mode aan als bewust risico, en zet dat eerlijk in de privacyverklaring (K-03).
- **Inspanning:** S.

### High

**K-02: Pakketten met bekende lekken**
- **Bewijs (GEMETEN):** `npm audit --omit=dev` vindt 14 kwetsbaarheden, waarvan 2 critical en 10 high.
  - next 16.1.1 valt binnen het kwetsbare bereik (t/m 16.4.4). Onder meer cachevergiftiging en DoS.
  - nodemailer 7.0.10 valt binnen het kwetsbare bereik (t/m 10.1.3). Onder meer injectie via regeleinden (CRLF) en SMTP-opdrachten.
- **Oplossing:** `npm i next@latest nodemailer@latest`, daarna `npm audit fix`. Werk sharp apart bij. Bouw de site daarna en test de formulieren.
- **Inspanning:** S–M.

**K-03: De privacyverklaring klopt niet met wat er werkelijk gebeurt**
- **Locatie:** `app/privacy/page.tsx:121-125`.
- **Bewijs (GEOBSERVEERD):** er staat "Voor Google Analytics vragen wij eerst uw toestemming", maar GA4 stuurt al eerder gegevens (K-01). Verder ontbreekt:
  - de conversiemeting van Google Ads en de gclid;
  - Vercel en de mailprovider als verwerkers;
  - doorgifte van gegevens naar de VS;
  - de rechtsgrond per doel;
  - de mail bij een niet-afgemaakt formulier: naam, telefoon en probleem gaan ook naar de eigenaar als iemand niet op versturen drukt (`app/api/afspraak/onvoltooid/route.ts`).

  De laatste versie is van 14 februari 2026.
- **Oplossing:** herschrijf de verklaring. Zet bij het formulier: "Ook als u het formulier niet afmaakt, kunnen wij u op dit nummer terugbellen", met een link naar de privacyverklaring.
- **Inspanning:** M.

**K-04: Nergens een vestigingsadres**
- **Locatie:** footer, `/voorwaarden` en `/privacy`.
- **Bewijs (GEOBSERVEERD):** het KvK- en btw-nummer staan er wel, een adres nergens. Art. 3:15d BW vraagt het geografische adres (AFGELEID; de juridische toets is aan de eigenaar).
- **Oplossing:** zet het adres in de footer, de voorwaarden en de privacyverklaring. Alleen in de voorwaarden is al beter dan nergens.
- **Inspanning:** S.

**K-05: Het herroepingsrecht ontbreekt**
- **Locatie:** `/voorwaarden`.
- **Bewijs (GEOBSERVEERD):** een afspraak per telefoon of online is een overeenkomst op afstand (art. 6:230o e.v. BW). De voorwaarden noemen geen bedenktijd en hebben geen modelformulier. Ze vragen de klant ook niet om in te stemmen met eerder beginnen. Daardoor is de annuleringsboete van €43,50 waarschijnlijk niet af te dwingen (AFGELEID).
- **Oplossing:** voeg een paragraaf over herroeping toe, met een modelformulier. Laat de klant bij de bevestiging instemmen met "beginnen binnen 14 dagen".
- **Inspanning:** S.

**A-01: Tv wordt aangeboden, maar de eigenaar doet geen tv-werk**
- **Locatie:** de pagina `/diensten/tv-installatie`. Daarnaar wordt gelinkt vanuit:
  - `computerhulp-aan-huis`, `diensten` en `regio/[slug]`;
  - `ServiceCrossLinks` en `ServicesSection`;
  - `lib/kennisbank.ts`;
  - `lib/cities.ts` (smart-tv in ongeveer 28 stadsteksten).
- **Bewijs (GEOBSERVEERD):** gevonden met grep.
- **Impact:** aanvragen voor werk dat geweigerd wordt, en bezoekers die zich bedrogen voelen.
- **Oplossing:** stuur de pagina met een 308 door naar `/diensten`, of zet hem op noindex en haal alle links weg. Haal tv ook uit de lijsten, de kennisbank en de stadsteksten.
- **Inspanning:** M.

**A-02: Reparaties worden beloofd**
- **Locatie:**
  - `app/diensten/computer-laptop-hulp/page.tsx`: "We vervangen laptopschermen, accu's en toetsenborden" en de kop "Vervangen aan huis";
  - `printer-scanner-hulp`;
  - `diensten`.
- **Bewijs:** GEOBSERVEERD.
- **Oplossing:** herschrijven naar "we zoeken uit wat er mis is en vertellen u eerlijk of reparatie zin heeft".
- **Inspanning:** S.

**C-02: Stadspagina's lijken sterk op elkaar**
- **Bewijs (GEMETEN):** overlap gemeten met de Jaccard-index op reeksen van 5 woorden.

  | Vergelijking | Overlap |
  |---|---|
  | De 51 computerhulp-stadspagina's onderling | gemiddeld 0,57 (0,54–0,63) |
  | De student-stadspagina's onderling | 0,64–0,69 |

  De veelgestelde vragen zijn per stad gelijk; alleen de plaatsnaam verschilt.
- **Oplossing:** geef elke stad echte lokale inhoud: wijken, een review uit die plaats, reistijd. Begin bij Bollenstreek, Den Haag en Leiden. Schrap opvulling zoals "Keukenhof 7 miljoen bezoekers".
- **Inspanning:** L.

**E-01: Twee pagina's per stad**
- **Bewijs (GEMETEN):** computerhulp-aan-huis-X en student-aan-huis-X hebben elk een canonical naar zichzelf. Per stad overlappen ze 0,46–0,48. Ze dingen deels naar dezelfde zoekvraag.
- **Oplossing:** kies op basis van de vertoningen per variant in Search Console:
  - óf de studentpagina krijgt een eigen zoekintentie;
  - óf ze gaat op in de computerhulp-pagina, met een 308.

  Dit hangt samen met de open vraag om de 51 studentpagina's op noindex te zetten.
- **Inspanning:** L.

**J-01: Het offerteformulier gooit weg wat de klant typt**
- **Locatie:** `app/offerte-aanvragen/page.tsx:112-113`.
- **Bewijs (GEOBSERVEERD):**
  - De code leest `formData.get('deadline')` en `formData.get('beschrijving')`. De velden heten echter `tijdlijn` (regel 384) en `opmerkingen` (regel 403). Die waarden komen dus altijd als `null` binnen.
  - `functionaliteiten`, `bedrijf` en `technologie` worden helemaal niet meegestuurd.
  - De typewaarden komen niet overeen met de labels in de route.
- **Oplossing:** koppel de velden goed, of haal de pagina weg (A-06).
- **Inspanning:** S.

### Medium

**A-03: Claims die niet te bewijzen zijn**
- **Bewijs (GEOBSERVEERD):**
  - "In 7 van de 10 gevallen ligt het aan de router" (wifipagina);
  - "Klanten uit Delft, Rotterdam, Den Haag…" (`/locaties`);
  - "dagelijks", "de meeste problemen" en "HBO-opgeleide studenten";
  - een afrondingsfout in de inwonertallen: Rotterdam krijgt "meer dan 700.000" (`lib/cityContent.ts`).
- **Oplossing:** schrappen, of vervangen door iets wat te controleren is.
- **Inspanning:** S.

**A-04: De site zegt "onze studenten", de reviews zeggen "Adam"**
- **Bewijs (GEOBSERVEERD):** ongeveer twee derde van de reviews noemt Adam bij naam. De site stelt hem nergens voor. De vraag "wie komt er bij mij thuis?" krijgt geen antwoord.
- **Oplossing:** een blok "Wie komt er bij u thuis?" met naam en foto. Dat is een beslissing van de eigenaar.
- **Inspanning:** M.

**A-05: "Geen verplichtingen" tegenover een annuleringsboete**
- **Locatie:** "Geen verplichtingen" staat in `app/afspraak-maken/page.tsx:13` en `components/AfspraakForm.tsx:758`. De boete van €43,50 bij annuleren binnen 24 uur staat in `app/voorwaarden/page.tsx:108`.
- **Bewijs:** GEOBSERVEERD.
- **Oplossing:** "Gratis annuleren tot 24 uur vooraf", of de boete schrappen.
- **Inspanning:** S.

**A-06: Een ander bedrijf op deze site**
- **Locatie:** `/website-laten-maken` en `/offerte-aanvragen`.
- **Bewijs (GEOBSERVEERD):** deze pagina's verkopen websites aan zzp'ers en bedrijven. Ze hebben een andere stijl en de mails bevatten emoji. Ze staan op noindex en linken alleen naar elkaar.
- **Oplossing:** stuur ze met een 308 door naar `/`, of verhuis ze naar een eigen domein. Daarmee vervallen ook J-01, J-02, J-04, B-03, E-02, G-05 en M-02, en een deel van J-03.
- **Inspanning:** S.

**C-01: Geen zichtbare link naar het Google Bedrijfsprofiel**
- **Bewijs (GEMETEN):** 0 links. `GBP_URL` staat alleen in de schema-markup (`sameAs`).
- **Oplossing:** "Bekijk ons op Google" in de footer en op /contact, plus een link om een review te schrijven.
- **Inspanning:** S.

**D-01: Oude blog-URL's eindigen live op een 404**
- **Bewijs (GEMETEN, live):** `/index.php/2025/08/07/hello-world` → 308 → `/2025/08/07/hello-world` → 404. Lokaal werkt de regel wel.
- **Oplossing:** test opnieuw na de volgende deploy. Werkt het dan nog niet, schrijf de regel in `next.config.js:15` dan zonder regex.
- **Inspanning:** S.

**D-02: Een tweede bedrijfsentiteit naast LocalBusiness**
- **Locatie:** `app/page.tsx:81-82,145` en `app/over-ons/page.tsx:25-26`.
- **Bewijs (GEOBSERVEERD):** er staat een aparte entiteit `#organization`, met andere logomaten (200×60 en 250×60). Het echte logo is 360×142.
- **Oplossing:** laat de publisher naar `#localbusiness` verwijzen en neem het logo op als ImageObject van 360×142.
- **Inspanning:** S.

**F-01: Geen vast ontwerpsysteem**
- **Bewijs (GEOBSERVEERD):** de site gebruikt 9 hero-varianten, 9 knopimplementaties, ongeveer 12 kaartstijlen, 5 stappenblokken, 3 prijsblokken en 2 FAQ-stijlen.
- **Oplossing:** gedeelde componenten:
  - PageHeader, SectionHeader, Panel, Faq en CtaBand;
  - CallButton en AppointmentButton;
  - twee kaarten;
  - één stappenblok en één prijsblok.
- **Inspanning:** L.

**G-01: De dienstensectie is op mobiel te lang**
- **Bewijs (GEMETEN, op 360 px):**
  - de tekstkolom is ongeveer 148 px breed, zo'n 17 tekens per regel;
  - beschrijvingen lopen over 6–7 regels;
  - de hele sectie is ongeveer 1.700 px hoog.
- **Oplossing:** fototegels in twee kolommen, elk met de naam en één regel over het probleem. De sectie wordt dan ongeveer 900 px.
- **Inspanning:** M.

**I-01: Bij tekst op 200% loopt de header over**
- **Bewijs (GEMETEN, eerder vandaag):** op 360 px met tekst op 200% wordt de header breder dan het scherm. Dat valt onder WCAG 1.4.4 en 1.4.10.
- **Oplossing:** laat de header afbreken en verberg het telefoonnummer onder een bepaalde breedte.
- **Inspanning:** S.

**J-02: De mails van de offerte-route**
- **Locatie:** `app/api/offerte/route.ts:234` en `:93-101, 361`.
- **Bewijs (GEOBSERVEERD):**
  - Het onderwerp staat tussen enkele aanhalingstekens. De klant krijgt daardoor letterlijk `${BUSINESS.NAME}` te zien.
  - Er is geen time-out op de SMTP-verbinding.
  - De route wacht op de bevestigingsmail aan de klant. Mislukt die, dan ziet de klant een foutmelding terwijl de aanvraag al binnen is. Het gevolg zijn dubbele inzendingen.
- **Oplossing:** vervalt met A-06. Anders het patroon van /api/afspraak overnemen.
- **Inspanning:** S.

**J-03: De rate limit beschermt weinig, en de route kan mail naar willekeurige adressen sturen**
- **Locatie:** `lib/rate-limit.ts` en `app/api/afspraak/route.ts`.
- **Bewijs (AFGELEID):**
  - De teller staat in het geheugen van één serverless-instantie. Elke andere instantie telt opnieuw.
  - Zonder token uit stap 1 stuurt de route toch een mail met de bedrijfsnaam naar elk opgegeven adres.
- **Oplossing:** stuur de klantbevestiging alleen bij een geldig token. Gebruik een rate limit op Vercel KV of Upstash.
- **Inspanning:** M.

**K-06: De cookiebanner stuurt richting accepteren**
- **Locatie:** `components/CookieConsent.tsx:73-95`.
- **Bewijs (GEOBSERVEERD):**
  - "Weigeren" is grijs, "Accepteren" heeft een blauwe kleurovergang.
  - De tekst noemt geen doel.
  - Een gemaakte keuze is later niet te wijzigen.
- **Oplossing:** twee gelijke knoppen, "voor advertentiemeting van Google" in de tekst, en een link "Cookie-instellingen" in de footer.
- **Inspanning:** S.

**K-07: De CSP staat 'unsafe-inline' en 'unsafe-eval' toe**
- **Locatie:** `next.config.js`.
- **Bewijs (GEMETEN, live headers):** daarnaast staat `img-src` open voor elke https-bron, en de Referrer-Policy is `origin-when-cross-origin`.
- **Oplossing:**
  - haal 'unsafe-eval' weg en test;
  - zet de Referrer-Policy op `strict-origin-when-cross-origin`;
  - stap later over op een CSP met nonce.
- **Inspanning:** M.

### Low

| ID | Probleem | Locatie | Oplossing |
|---|---|---|---|
| A-07 | Jargon en Engels: "IT-Problemen Snel Opgelost", "FAQ", "fixen", "domotica" | standaardtitel, diverse pagina's | Nederlands op B1-niveau |
| B-01 | Het logo is de `og:image` op 4 pagina's | `diensten/computerhulp-senioren`, `smartphone-hulp-aan-huis`, `computercursus-ouderen` (`:28`), `website-laten-maken/layout.tsx:14` | `OG_IMAGE` gebruiken |
| B-02 | De zes kaartfoto's hebben `alt=""` | 112 pagina's | Korte alt-tekst: student plus handeling |
| B-03 | H1 "Vraag Uw Website Offerte Aan" | `/offerte-aanvragen` | Vervalt met A-06 |
| D-03 | De auteur van kennisbankartikelen heeft geen @id | `app/kennisbank/[slug]/page.tsx:110` | `{'@id': BUSINESS_ENTITY_ID}` |
| D-04 | De FAQ-vraag in de schema-markup wijkt af van die op de pagina | `wifi-internet-hulp/page.tsx:58` en `:78` | Eén lijst voor beide gebruiken |
| D-05 | Twee robots-metatags op de 404-pagina | `app/not-found.tsx` | De robots-instelling van de layout overschrijven |
| D-06 | http://www gaat via twee redirects | domeininstellingen in Vercel | www direct naar het hoofddomein laten verwijzen |
| D-07 | Bevestigingspagina's zonder canonical | `/afspraak-bevestiging`, `/offerte-bevestiging` | Optioneel; ze staan al op noindex |
| E-02 | Pagina's waar niets naartoe linkt | `/website-laten-maken`, `/offerte-aanvragen` | Zie A-06 |
| E-03 | De broodkruimel is verborgen op dienst- en stadspagina's | `components/Breadcrumb.tsx:16-24` | Bewuste keuze; eventueel compact onder de hero |
| F-02 | Witte banden met rechte hoeken tussen de ronde panelen | dienstpagina's, AvailableInCities, NearbyCities | Eén paneelcomponent |
| F-03 | Dezelfde keukentafelfoto twee keer binnen drie schermen | homepage | Een andere foto kiezen |
| G-02 | De reviewcarrousel werkt op mobiel alleen met vegen en bolletjes | `TestimonialsCarousel.tsx:113-136` | Knoppen "Vorige" en "Volgende" ook op mobiel |
| G-03 | `.section-title` staat vast op 32 px | `globals.css` | `clamp()` gebruiken |
| G-04 | Stadspagina's tellen 12 secties | CityPageTemplate | Terug naar ongeveer 9 |
| G-05 | 15 px horizontale overloop op 320 px | `/website-laten-maken` | Vervalt met A-06 |
| J-04 | Offerteformulier: focus gaat niet naar de fout, de servermelding wordt genegeerd, autocomplete ontbreekt | offerte-aanvragen | Vervalt met A-06 |
| J-05 | Een ongebruikte proxy zonder beveiliging | `/api/postcode-lookup` | Verwijderen |
| L-01 | Dode code: `RATE_LIMITS.contact`, en de SMTP-configuratie staat er drie keer | `lib/` | Opruimen; één gedeelde transportfunctie |
| L-02 | Geen `.env.example`; de HMAC-sleutel wordt afgeleid van `SMTP_PASS` | `lib/lead-token.ts:49` | Een aparte `LEAD_TOKEN_SECRET` |
| M-01 | Eerst bellen en dan het formulier invullen telt als twee conversies; `transaction_id` voorkomt geen dubbeltelling | `AfspraakForm.tsx` | Een vaste ID per aanvraag |
| M-02 | Het offerteformulier wordt niet gemeten | – | Vervalt met A-06 |

## E. Geslaagde punten

- **A. Content:**
  - het eerste scherm zegt wat het bedrijf doet, voor wie, waar, en hoe u contact opneemt;
  - echte reviews, woord voor woord overgenomen, met bron;
  - geen placeholders.
- **B. On-page SEO:**
  - geen dubbele titels of beschrijvingen;
  - titels van 32–60 tekens;
  - overal precies één H1;
  - Open Graph compleet;
  - beschrijvende bestandsnamen;
  - geen kapotte links;
  - elke pagina binnen 2 klikken vanaf de homepage.
- **C. Local SEO:**
  - naam, adres en telefoon overal gelijk;
  - overal klikbare tel- en mailto-links;
  - goede lokale interne links;
  - geen zelfbedachte aggregateRating.
- **D. Technische SEO:**
  - https en één host;
  - echte 404's;
  - redirects in één stap;
  - robots.txt en sitemap kloppen;
  - canonicals verwijzen naar de pagina zelf;
  - de inhoud staat in de server-HTML;
  - JSON-LD zonder fouten;
  - één LocalBusiness-ID.
- **E. Architectuur:**
  - navigatie, logo-link en footer in orde;
  - diensten en contact op 1 klik.
- **G. Mobiel:**
  - geen overloop van 320 tot 1920 px, op G-05 na;
  - kleine tikdoelen komen alleen voor in lopende tekst, en daarvoor geldt een uitzondering;
  - de bel- en afspraakknop staan boven de vouw en vallen niet onder de cookiemelding.
- **H. Performance:**
  - LCP 2,0 s in de labmeting (trage 4G, processor 4× vertraagd);
  - AVIF en WebP, vaste afmetingen en lazy loading;
  - systeemlettertype;
  - caching.
- **I. Toegankelijkheid:**
  - Lighthouse 100;
  - skip-link;
  - zichtbare focusring;
  - menu met ARIA en sluiten met Escape;
  - bij formulierfouten gaat de focus naar de fout en staat er `role=alert`;
  - `lang="nl"`;
  - geen automatisch afspelende beweging.
- **J. Functionaliteit:** het afspraakformulier
  - controleert in de browser én op de server;
  - bewaart een concept;
  - heeft een honeypot die niets weggooit;
  - geeft bij een SMTP-storing een 503 met het belnummer.
- **K. Security:**
  - HSTS, nosniff en frame-ancestors;
  - geen geheimen in git, de bundels of `public/`;
  - invoer in mails wordt geëscaped;
  - KvK- en btw-nummer staan op de site.
- **L. Codekwaliteit:** tsc geeft 0 fouten, eslint 0 meldingen, en jest 57 van 57 geslaagd.
- **M. Conversie:**
  - bellen is op elke pagina de eerste knop;
  - WhatsApp en mail als alternatief;
  - geen persoonsgegevens in de meting.
- **N/A:**
  - hreflang: de site is eentalig;
  - European Accessibility Act: de uitzondering voor micro-ondernemingen geldt (AFGELEID).

## F. Verbeterplan

1. **Critical:** K-01, samen met K-03.
2. **Snelle winst (inspanning S):**
   - K-02, A-06, K-04, K-05, A-05, A-02;
   - C-01, D-02, K-06, J-05.

   A-06 lost meteen ook J-01, J-02, J-04, B-03, E-02, G-05 en M-02 op.
3. **Techniek en SEO:**
   - D-01, opnieuw testen na de deploy;
   - K-07, J-03;
   - D-03 t/m D-07, L-01 en L-02.
4. **Inhoud:**
   - A-01, A-03, A-04 en A-07;
   - C-02;
   - E-01, nadat er besloten is over de studentpagina's.
5. **UX/UI en conversie:**
   - G-01, F-01, G-02 t/m G-04;
   - F-02, F-03, I-01 en M-01.
6. **Verder:**
   - velddata ophalen zodra het daglimiet weer vrij is;
   - een testinzending doen, samen met de eigenaar;
   - testen in Safari op iOS.

## G. Adviezen

- De FAQPage-markup op 122 pagina's levert geen rich results meer op. Laat hem staan, maar steek er geen tijd in.
- Zet het woord "Menu" naast het hamburgericoon.
- WhatsApp en een terugbelknop in de hero. Dat beslist de eigenaar.
- Prijs: €56, tegen €44,97 en €40,50 bij de twee concurrenten. Dit is het enige punt waarop de site duidelijk verliest. Ook dat beslist de eigenaar.
- Vervang het verzonnen "studenten" door één echt gezicht. Dat werkt sterker dan elk designeffect.
- `.env` en het OAuth-geheim staan in een OneDrive van de hogeschool. Haal ze uit de synchronisatie.
