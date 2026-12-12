# Betrouwbaarheid en gebruiksgemak, 13 december 2026

Opdrachtgever: eigenaar. Uitvoerder: conversie-specialist. Bron: de lokale productiebuild op 127.0.0.1:3000 van vandaag, met de lokale wijzigingen van 12 en 13 dec erin. Oude rapporten zijn niet gebruikt.

Wijzigingen: geen. Niets gecommit, niets live, geen formulier ingestuurd.

## Wat ik deed

- Gemeten in headless Chrome, op 360x740 (telefoon) en 1440x900 (computer): de eerste schermvulling, de plek van de belknop, de plek van de prijs, de cookiemelding, de sticky balk, het formulier.
- Pagina's: `/`, `/computerhulp-aan-huis-den-haag`, `/tarieven`, `/afspraak-maken`, `/diensten/computerhulp-senioren`, `/student-aan-huis-den-haag`.
- Gecontroleerd in de code: `components/AfspraakForm.tsx`, `components/layout/StickyMobileBar.tsx`, `components/CookieConsent.tsx`, `lib/testimonials.ts`, `app/voorwaarden/page.tsx`, `app/afspraak-maken/page.tsx`.
- Trustpilot nagekeken (besluit 13 dec): TrustScore 4,8 over 53 reviews, nieuwste review 6 dec 2026. Dit klopt met `lib/testimonials.ts` (GEMETEN, extern: nl.trustpilot.com/review/computerhulpzh.nl).

## Verkeer en meting, als uitgangspunt

- Advertentieklikken 8 nov t/m 5 dec: 668, dus ongeveer 167 per week. CVR 4,2 procent. Ongeveer 25 aanvragen per week (GEOBSERVEERD: `kantoor/kennis/meting.md`).
- CVR per paginatype: `/tarieven` 1,6 procent, `/computerhulp-aan-huis` 5,4 procent, stadspagina's 7,7 procent (computerhulp) en 10,4 procent (student). Bron: `meting.md`.
- Mobiel levert 85 tot 90 procent van de conversies (kennisbank en opdracht).
- Bij elk punt staat hieronder hoeveel verkeer het raakt. Dat is nooit meer dan het totaal van ongeveer 167 klikken per week, en voor mobiel het grootste deel.

## Wat de telefoon van 360 px laat zien

| Pagina | Header | H1 | Belknop (bereik) | Prijs in de vouw |
|---|---|---|---|---|
| Home | 0-68 | 112-220 | 375-435, zichtbaar | nee |
| Den Haag | 0-68 | 112-184 | 392-452, zichtbaar | nee (€14,50 op 4155 px) |
| Senioren (dienst) | 0-68 | 112-184 | 418-479, zichtbaar | nee (op 3062 px) |
| Student Den Haag | 0-68 | 112-184 | 392-452, zichtbaar | nee (op 3476 px) |
| Tarieven | 0-68 | 189-250 | alleen icoon in de header | ja: €14,50 op 507 px, €56 op 698 px |
| Afspraak maken | 0-68 | 96-140 | alleen icoon in de header (12-56 px) | niet van toepassing |

GEMETEN met puppeteer-core op Chrome (scripts in de scratchpad, niet in de repo).

Stapelbalk op telefoon, na de eerste scroll van 40 px: cookiemelding 574-664 en sticky balk 664-740. Samen 166 px van 740 px, dus 22 procent van het scherm. Dit is GEMETEN.

Positief, GEMETEN: de belknop staat in beeld op home, Den Haag, dienst en student-landing. De cookiemelding op telefoon verschijnt pas na de eerste scroll en blokkeert dus de eerste vijf seconden niet. De H1 bevat de zoekterm, bijvoorbeeld "Computerhulp aan huis Den Haag".

---

## Vondsten

### C-1 Wie komt er? Geen naam en geen gezicht, en de site en de reviews spreken elkaar tegen
- **Bewijs:** de site zegt "HBO ICT-student" of "IT-student" (home, Den Haag, `/afspraak-maken`, `components/CityPageTemplate.tsx`, `lib/cityContent.ts`). Maar in minstens tien reviews in `lib/testimonials.ts` staat "Adam". Op de site zelf komt de naam Adam niet voor, behalve in de reviews. GEOBSERVEERD via grep. De eigenaar doet volgens `kennis/bedrijf.md` alle klussen zelf. Dat is open besluit 4 en 13.
- **Wat de bezoeker ziet:** een belofte van een onbekende student, en reviews over een man met een naam die nergens anders staat. Ouderen zijn bang voor oplichting (`doelgroep.md`). Dat maakt wantrouwen waarschijnlijk.
- **Verkeer:** alle ongeveer 167 klikken per week.
- **Voorstel:** de eigenaar beslist eerst: wie komt er, mag de naam en een echte foto op de site. Daarna de tekst gelijk trekken op alle pagina's.
- **Tijd:** na 3 januari 2027, of met een uitdrukkelijk akkoord van de eigenaar als uitzondering.
- **Meten:** de mailbox. Het aantal aanvragen per week, vergeleken met de vier weken ervoor, en het beltikken in de Ads-meting.

### C-2 Afzeggen: de afspraakpagina zegt iets anders dan de voorwaarden
- **Bewijs:** `app/afspraak-maken/page.tsx` regel 13: "Afzeggen is gratis tot 24 uur van tevoren." `app/voorwaarden/page.tsx` regel 108: "Door klant: annuleren kost niets." GEOBSERVEERD.
- **Wat de bezoeker ziet:** de zin impliceert dat afzeggen na 24 uur geld kost. Dat strijdt met het besluit van 12 dec: er zijn geen annuleringskosten.
- **Verkeer:** iedereen die het formulier opent, ongeveer 167 klikken per week als bovengrens.
- **Voorstel:** schrappen van "tot 24 uur van tevoren", of de zin vervangen door "Afzeggen kost niets". Dat is het schrappen van een onware zin, dus volgens de regels van 6 dec toegestaan na akkoord van de eigenaar. De pagina is bevroren, maar een schrapping is de uitzondering.
- **Nu mogelijk:** ja, na akkoord eigenaar.
- **Meten:** niet meetbaar; het is een eerlijkheidsfout. Controleer op de live site.

### C-3 Op de formulierpagina is de telefoon alleen een icoon
- **Bewijs:** op 360 px staat op `/afspraak-maken` alleen het telefoonicoon in de header (12-56 px). Het nummer staat pas op 1935 en 2788 px, dus ver onder de vouw. Sticky balk is op deze pagina verborgen (`StickyMobileBar.tsx`, `hiddenPaths`). GEMETEN.
- **Wat de bezoeker ziet:** een formulier met zeven velden en geen zichtbaar nummer. Het primaire doel is bellen (`kennis/doelgroep.md`: 62 procent van de 65-plussers belt liever). Beltikken zijn de grootste daling (van 6,9 naar 3,1 procent, `meting.md`).
- **Verkeer:** iedereen die naar `/afspraak-maken` gaat op de telefoon.
- **Voorstel:** een regel boven het formulier: "Liever bellen? 085-8002006", met een grote knop. Of de sticky balk ook op deze pagina tonen.
- **Nu mogelijk:** nee. De formulierpagina is bevroren, en een nieuw nummer is nieuwe tekst. Na 3 januari 2027, of met akkoord van de eigenaar.
- **Meten:** beltikken per week uit Ads, vergeleken met de vier weken ervoor, en het belregister van het 085-nummer (dat ontbreekt nu, `meting.md`).

### C-4 De prijs op de landingspagina: €14,50 per kwartier, het totaal van €56 staat alleen op /tarieven
- **Bewijs:** op de landingspagina staat "€14,50 per kwartier, incl. btw" met "€12,50 voorrijkosten in Den Haag" eronder. Het totaal van €56 staat alleen op `/tarieven` (GEMETEN, `/tarieven` heeft het op 698 px). Op telefoon staat de prijs op landingspagina's op 4155 tot 9975 px. Bron: `kennis/regels.md` over de prijs in de hero en de ACM-regel.
- **Wat de bezoeker ziet:** een uurtarief zonder totaal. De Consumentenbond noemt een prijs per tijd ("in regie") een waarschuwingssignaal (`doelgroep.md`, aanvulling 11 dec).
- **Verkeer:** de landingspagina's, ongeveer 167 klikken per week.
- **Voorstel:** op de landingspagina bij de prijsblok de zin "€56 voor het eerste bezoek van 3 kwartier, incl. €12,50 voorrijkosten en btw" toevoegen. De eigenaar beslist ook over de prijs in de hero. Dat is een staand besluit (12 nov) en mag niet stilletjes terug.
- **Nu mogelijk:** nee. Het is nieuwe tekst op bevroren pagina's. Na 3 januari 2027, of met akkoord van de eigenaar.
- **Meten:** de CVR per landingspagina, vier weken voor en na. Let op de meetbreuk van 12 dec (snelheidsclaim) en 13 dec (sterren en pil).

### C-5 Op telefoon blokkeert de stapel van cookiemelding en sticky balk 22 procent van het scherm
- **Bewijs:** GEMETEN. Na 40 px scroll: cookiemelding 574-664 px (90 px), sticky balk 664-740 px (76 px). Blijft zichtbaar tot de keuze is gemaakt. De cookiemelding is ook op computer zichtbaar, rechtsonder, maar blokkeert geen knop.
- **Wat de bezoeker ziet:** twee balken boven elkaar op een klein scherm. Dat leest rommelig voor iemand die weinig van computers weet.
- **Verkeer:** alle telefoonbezoekers die verder scrollen dan 40 px. Dat is vrijwel iedereen die de vouw voorbij gaat.
- **Voorstel:** de cookiemelding op telefoon kleiner maken of de sticky balk pas tonen na het kiezen. Dat is een wijziging aan een gedeeld component (`CookieConsent`, `StickyMobileBar`), dus na 3 januari.
- **Nu mogelijk:** nee, bevroren. Let op de meetbreuk van 4 dec op de cookiemelding.
- **Meten:** het aandeel telefoonbezoekers dat de sticky balk gebruikt, en het beltikken per week.

### C-6 Het formulier vraagt zeven verplichte velden, en voor kinderen die voor hun ouder zoeken is er geen vraag "voor wie"
- **Bewijs:** `components/AfspraakForm.tsx` regels 65-70 en het veld `probleem` (regel 89ff.): naam, telefoon, e-mail, straat, postcode, woonplaats, "Waar gaat het om?" zijn alle verplicht. GEMETEN: `novalidate` staat aan, validatie gebeurt in de code. Er is geen veld voor "voor wie is de hulp". GEOBSERVEERD: grep op "voor uw ouder", "voor mijn moeder" en dergelijke levert niets op de site op.
- **Wat de bezoeker ziet:** een kind dat voor een ouder zoekt, vult een adres in dat niet het zijne is, en moet e-mail opgeven. Het besluit van 16 nov maakte e-mail verplicht. De meting noemt geen effect daarvan (`meting.md`, controle 6 dec: het terugdraaien is geen terugkeer naar de gemeten stand).
- **Positief:** foutmeldingen staan inline, met role="alert", en het focus gaat naar de eerste fout. Honeypot is visueel verborgen (`-9999px`). Gemeten en goed.
- **Verkeer:** alle formulierbezoekers. Het formulier kwam in de meting van 16 nov tot 5 dec op 15 aanvragen per vier weken, tegenover 25 ervoor (`meting.md`). Dat is ruis, maar wel de richting die de eigenaar moet zien.
- **Voorstel:** één keer de e-mail optioneel maken, het adres in het gesprek laten vragen, en "voor wie is de hulp?" als optioneel veld toevoegen. Dat zijn drie wijzigingen tegelijk; volgens de regels van de kantoor één wijziging tegelijk. Daarom: kies eerst één.
- **Nu mogelijk:** nee, het formulier is bevroren.
- **Meten:** formulierbezoeken en -aanvragen per week, en de verhouding stap-één-afgerond in GA4 (als die meetbaar is; `meting.md` zegt GA4 nu onvoldoende).

### C-7 Geen geografisch adres op de site
- **Bewijs:** GEOBSERVEERD: `app/contact/page.tsx`, `app/over-ons/page.tsx`, `components/layout/Footer.tsx` bevatten geen adres. In de voetregel staan KvK 91310318 en btw NL865613461B01. In `app/privacy/page.tsx` komt "adres" alleen voor als dataveld.
- **AFGELEID:** art. 3:15d BW vereist voor online dienstverleners het geografisch adres waar de ondernemer is gevestigd (bron: wetten.overheid.nl, artikel 3:15d BW). Dit moet de controleur of een jurist nagaan; ik ben niet zeker van de juiste formulering.
- **Wat de bezoeker ziet:** een bedrijf zonder fysiek adres. Oplichters verbergen hun adres ook. Dat geeft wantrouwen.
- **Verkeer:** alle bezoekers van de footer, ongeveer 167 klikken per week.
- **Voorstel:** de eigenaar beslist welk adres (zakelijk, postbus of een bezoekadres). Het adres in footer en `/contact`. Let op privacy: als het een thuisadres is, is het zijn keuze.
- **Nu mogelijk:** de footer is een gedeeld component, dus bevroren. Na 3 januari, of eerder op akkoord van de eigenaar.
- **Meten:** geen conversiemeting; het is een wettelijke en vertrouwenskwestie.

### C-8 Tarieven: de pagina waar de bezoeker naartoe gaat, converteert het slechtst
- **Bewijs:** CVR `/tarieven` 1,6 procent, tegenover 5,4 tot 10,4 procent op de landingspagina's (`meting.md`). GEMETEN op de pagina: de grootste cijfer is €14,50, het totaal €56 staat er daarna (GEMETEN, 507 en 698 px).
- **Wat de bezoeker ziet:** een pagina vol FAQ en tarieven, met een grote uurprijs en een belknop onderaan. Bezoekers die een prijs willen zoeken, lezen veel tekst en gaan weg.
- **Verkeer:** onbekend, `/tarieven` krijgt een deel van de klikken. Dat aantal ontbreekt in de meting. Dat is de eerste meetlacune.
- **Voorstel:** het totaal van €56 bovenaan en groter dan €14,50. Dat is een ordewijziging op een bevroren pagina.
- **Nu mogelijk:** nee. Na 3 januari.
- **Meten:** CVR van `/tarieven` met dezelfde stand als nu als nulmeting.

### C-9 Naamgeving van de helper verschilt per pagina
- **Bewijs:** home "IT-student" (`/`), landingspagina's en `/afspraak-maken` "HBO ICT-student", bevestiging "Uw computerhulp". GEMETEN. Besluit 11 dec zegt "HBO ICT-student klopt". Besluit 13 (open) vraagt of de eigenaar zelf student is.
- **Wat de bezoeker ziet:** drie namen voor dezelfde persoon. Dat voelt onduidelijk.
- **Voorstel:** één term kiezen, nadat de eigenaar open besluit 13 heeft beantwoord. Pas dan de tekst op alle pagina's gelijk trekken.
- **Nu mogelijk:** nee; eerst het besluit.
- **Meten:** geen; het is een consistentiekwestie.

### C-10 Meetbreuk: de prijs in de hero, twee bronnen zeggen twee dingen
- **Bewijs:** `kennis/regels.md` zegt dat de prijs in de hero op 12 nov is weggehaald. `rapporten/2026-12-06-controle.md`, aangehaald in `meting.md`, zegt dat de prijs "sinds 16 september al niet in de hero" stond.
- **Wat dat betekent:** het is onduidelijk wat de daling van 12 nov veroorzaakte. Dat weet de data-analist.
- **Voorstel:** de data-analist zet de juiste datum in `meting.md` en `besluiten.md`. Geen sitewijziging.
- **Nu mogelijk:** ja, administratief, zonder site-wijziging.

### C-11 Reviews: positief, maar de carrousel verbergt de meeste
- **Bewijs:** GEMETEN: "Veeg opzij", pijltjes "Vorige reviews" en "Volgende reviews", de Trustpilot-link opent in een nieuw tabblad. Trustpilot nagekeken: 4,8 over 53, nieuwste 6 dec. `components/TestimonialsCarousel.tsx` toont `slice(0, 6)`.
- **Wat de bezoeker ziet:** een sterke bron, maar de meeste reviews zijn niet zichtbaar zonder vegen.
- **Voorstel:** drie reviews in de HTML zichtbaar houden, en de Trustpilot-link prominenter op de telefoon. Dat is bevroren; na 3 januari.
- **Nu mogelijk:** nee.
- **Meten:** geen eigen meting.

### C-12 De foto in de hero: onbekend of het een echte klus is
- **Bewijs:** `hero-tafel-los.webp`, `hero-deur-los.webp`, `dienst-*.webp`. De bestandsnamen wijzen op losse stockfoto's. Ik kan dat niet bewijzen. GEOBSERVEERD: de foto toont een oudere vrouw en een jongere man achter een laptop.
- **Wat de bezoeker ziet:** als het stock is, wantrouwen ("wie is dat?"). `doelgroep.md` zegt: "stockfoto's worden niet bekeken".
- **Voorstel:** de eigenaar bevestigt of dit echte foto's zijn van echte klussen. Zo niet, dan vervangen door een echte foto van de eigenaar of de student mét klant. Let op: de eigenaar heeft gezegd dat er altijd een mens mét klant in beeld moet zijn.
- **Nu mogelijk:** vraag aan de eigenaar. Vervangen na 3 januari.

### C-13 Bel-knop op de computer: wit, en Afspraak maken donker
- **Bewijs:** GEMETEN op 1440x900: Bel is wit met blauwe tekst, Afspraak maken is donker met een dunne rand. De belknop heeft minder visueel gewicht dan de afspraakknop, terwijl het primaire doel bellen is.
- **Verkeer:** computerbezoekers.
- **Voorstel:** bij de hero op de computer de belknop blauw gevuld maken, zoals op telefoon.
- **Nu mogelijk:** nee, de hero is bevroren. Na 3 januari.

### C-14 Twee claims die de eigenaar zelf heeft goedgekeurd, maar die niet gemeten zijn
- **Bewijs:** "De meeste problemen worden binnen de minimale afname opgelost" (landingspagina's). "Vaak vandaag of morgen geholpen" (pil in de hero). Besluit 13 dec.
- **Wat het risico is:** als het niet klopt, is het misleidend. Zet de telling van het belregister en de mailbox ernaast, zodat de eigenaar het kan zien.
- **Voorstel:** de eigenaar houdt een logboek bij van hoe snel de eerste afspraak was. Dat is ook de bron voor C-4 en C-8.
- **Nu mogelijk:** geen sitewijziging nodig.

---

## Wat goed werkt (GEMETEN of GEOBSERVEERD)

- De H1 bevat de zoekterm, en de belknop staat op telefoon in de vouw op de pagina's die ik heb gemeten.
- De cookiemelding op telefoon verschijnt pas na de eerste scroll.
- Formulierfouten staan inline, met role="alert".
- Trustpilot is goed zichtbaar, met een link die naar de echte pagina gaat.
- De KvK-nummer en het btw-nummer staan in de voetregel.
- Het tarief voor het eerste bezoek van €56 staat op `/tarieven` met voorrijkosten en btw, zoals de ACM-regel vraagt.

## Keuzes voor de eigenaar

1. **C-1:** wie komt er, en mag de naam en een echte foto op de site? Dit beslist de rest van de tekst.
2. **C-2:** akkoord om "gratis tot 24 uur van tevoren" te schrappen? Dat kan nu.
3. **C-3:** een zichtbaar telefoonnummer boven het formulier op telefoon, na 3 januari?
4. **C-4 en C-8:** het totaal van €56 op de landingspagina's en bovenaan `/tarieven`? De prijs in de hero blijft een besluit van 12 nov.
5. **C-6:** welke van de drie formulierwijzigingen eerst: e-mail optioneel, adres in het gesprek, of "voor wie is de hulp?".
6. **C-7:** welk adres komt op de site? Let op privacy.
7. **C-9:** welke naam voor de helper, nadat open besluit 13 is beantwoord.
8. **C-12:** zijn de hero-foto's echt?

## Meten

- Bij elke wijziging: vier weken voor en na, op dezelfde pagina's, met het belregister en de mailbox als maat (`meting.md`).
- Meetbreuken om te vermelden: 12 nov (redaction), 4 dec (ClickIdKeeper en cookiemelding), 12 dec (snelheidsclaim op bevroren pagina's), 13 dec (sterren en pil in de hero).
- Eén wijziging per keer op de landingspagina's (`kennis/bedrijf.md`, `kantoor/README.md`).

## Beperkingen

- De metingen zijn op een lokale productiebuild, niet op de live site via het netwerk van een bezoeker. Laadtijden zijn daarom niet representatief.
- Ik kon de echtheid van reviews en foto's niet controleren, behalve de Trustpilot-score.
- Het aantal bezoekers per pagina ontbreekt in de meting; het getal van ongeveer 167 klikken per week is het totaal van de advertenties.
- Het artikel uit de BW (C-7) is afgeleid en moet worden nagekeken.
