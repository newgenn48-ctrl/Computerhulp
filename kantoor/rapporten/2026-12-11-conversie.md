# Conversie-rapport, 11 december 2026

Opdrachtgever: teamleider. Medewerker: conversie-specialist. Alleen gelezen. Er is niets aan de site, het account of het formulier veranderd. Er is geen formulier ingestuurd.

Bewijsniveau per bewering: **GEMETEN** (zelf gemeten op de live site), **GEOBSERVEERD** (gezien in de code of op de pagina, met bestand en regel), **AFGELEID** (redenering of bron, met bron erbij).

Meetomgeving: live site `computerhulpzh.nl`, scherm 360×640, telefoon-emulatie met aanraakscherm, 2x pixeldichtheid. Schermafbeelding: `C:\Users\konia\AppData\Local\Temp\claude\s\607691588947\scratchpad\afspraak-360-scroll60.png`.

---

## Samenvatting

1. **Het bedrag staat niet in het eerste scherm.** Op de telefoon staat de prijs op `/student-aan-huis` op 3997 px en op `/computerhulp-aan-huis` op 4030 px (GEMETEN). Dat is ruim zes schermen naar beneden. De bezoeker ziet alleen de belknop, de afspraakknop en de pillen.
2. **De cookiemelding ligt over het e-mailveld.** Op `/afspraak-maken` bij 360×640 ligt de melding na de eerste scroll over het e-mailveld en de hulptekst eronder (GEMETEN, screenshot). Dat is een fout die bezoekers tegenhoudt.
3. **Veel tekst op de landingspagina's klopt niet.** De pagina's praten over "HBO-studenten" en "onze student". De eigenaar zegt op 6 dec 2026 dat hij zelf alle klussen doet en geen hbo-student is (`kantoor/besluiten.md`, 6 dec). De reviews noemen wel "Adam", maar een naam of foto van de persoon staat nergens op de site (GEOBSERVEERD). Dat is een vertrouwensprobleem dat je ziet voordat je belt.

---

## (a) Per pagina: wat wil de bezoeker weten, en wat krijgt hij?

Bron van het verkeer: advertenties naar `/student-aan-huis` en `/computerhulp-aan-huis`, en de 51 plaatspagina's (GEOBSERVEERD, `app/`). Ongeveer 670 advertentieklikken per 4 weken (GEMETEN, `kennis/meting.md`, 8 nov–5 dec). 85-90% komt van de telefoon (`kennis/doelgroep.md`).

### /student-aan-huis (360 px)

| Vraag van de bezoeker | Krijgt hij? | Bewijs |
|---|---|---|
| Wie komt er? | Ja, maar onjuist: "HBO-student", "Betrouwbare HBO-studenten" | GEOBSERVEERD `app/student-aan-huis/page.tsx` 164-168, 225. Eigenaar zegt geen hbo-student (`besluiten.md`, 6 dec) |
| Hoe snel? | Vaag. Geen tijd in de hero (`trustLine=""`, regel 177). Wel in de FAQ en in het formulier | GEOBSERVEERD regel 177; `AfspraakForm.tsx` 574 |
| Wat kost het? | Pas op 3997 px | GEMETEN |
| Wat als het niet lukt? | Pas in de FAQ van `/tarieven`, niet op deze pagina | GEOBSERVEERD `app/tarieven/page.tsx` 22 en 161 |
| Wat kost een afzegging? | Niet op deze pagina. Op `/afspraak-maken` staat "gratis tot 24 uur". De voorwaarden zeggen €43,50 binnen 24 uur | GEOBSERVEERD `app/afspraak-maken/page.tsx` 13; `app/voorwaarden/page.tsx` 108 |
| Wat is de volgende stap? | Ja: "Bel 085-8002006" en "Afspraak maken" staan boven de vouw | GEMETEN (y 316-451) |

Bij 360 px: H1 op 112-148, belknop 316-376, afspraakknop 388-451, pillen 463-539, foto 571-817 (GEMETEN).

### /computerhulp-aan-huis (360 px)

| Vraag | Krijgt hij? | Bewijs |
|---|---|---|
| Sluit de kop aan? | Ja, de H1 is "Computerhulp aan huis" | GEMETEN |
| Wie komt er? | Ja, maar onjuist: "Betrouwbare HBO-studenten" (pill), "HBO IT-student" in de hero | GEOBSERVEERD `app/computerhulp-aan-huis/page.tsx` 199-203, 210 |
| Hoe snel? | Ja, "Meestal binnen 24 uur" staat in de hero | GEMETEN (regel 210) |
| Wat kost het? | Pas op 4030 px | GEMETEN |
| Wat als het niet lukt? | In de FAQ, na de werkwijze | GEOBSERVEERD regel 131 |
| Nemen jullie de computer mee? | Antwoord: "Alleen bij een enkele hardwarefout overleggen we of een werkplaats zinvol is". Dat past niet bij het besluit om geen reparaties te doen | GEOBSERVEERD regel 127; `besluiten.md`, V-7 |

### /afspraak-maken (360 px)

| Onderdeel | Bevinding | Bewijs |
|---|---|---|
| Titel en intro | "Vul uw gegevens in… bellen we u meestal binnen een uur terug… Afzeggen is gratis tot 24 uur." Geen prijs op deze pagina | GEMETEN; `app/afspraak-maken/page.tsx` 13 |
| Stap 3 "Hoe het verdergaat" | "Onze HBO-student komt bij u thuis." De eigenaar liet alleen de bevestigingspagina aanpassen (6 dec) | GEOBSERVEERD `app/afspraak-maken/page.tsx` 29 |
| Cookiemelding | Overlapt het e-mailveld na de eerste scroll | GEMETEN, screenshot |
| Velden | 7 verplicht, zie deel (d) | GEOBSERVEERD `AfspraakForm.tsx` 62 |

### /tarieven

- Het tarief staat er duidelijk: €14,50 per kwartier, minimum 3 kwartier, €12,50 voorrijkosten, betalen achteraf (GEOBSERVEERD regels 86-98).
- Het totaal van €56 staat hier niet. Dat is de bewuste keuze van de eigenaar op 6 dec (`besluiten.md`), maar open besluit 12 zegt "laten staan" (ACM). Dat moet hij beslissen.
- Regel 137-138: "Bij ons komt altijd een HBO-student langs". Zelfde probleem als hierboven.
- Regel 22 (FAQ): "met een minimum van 3 kwartier (€43,50)" plus voorrijkosten. Het bedrag komt niet als losse prijs voor, maar de optelsom staat er niet bij.

### /over-ons, /faq, /waarom-ons

- `app/waarom-ons/page.tsx` 187 en 190: "Waarom zijn jullie goedkoper dan andere aanbieders?" en "Zijn jullie ook goedkoper dan de computerwinkel?". Dat is niet waar aangetoond. Computerredder kost €44,97 en wij €56 (`kennis/concurrenten.md`, `voorstellen.md` V-4). Dit is nog niet geschrapt; het stond niet op de lijst van 6 dec.
- `app/waarom-ons/page.tsx` regel 80: de tabel toont €56,00 all-in. Dat is het enige plek op de site met het totaal.
- `/over-ons`: geen naam, geen foto van de persoon (GEOBSERVEERD, `grep Adam` vindt alleen `lib/testimonials.ts`).

### Afspraakbevestiging (`/afspraak-bevestiging`)

- "Uw computerhulp komt bij u thuis" (regel 55). Goed, maar regel 95 zegt nog "HBO-student, uitleg in gewone taal". Dat moet mee.

### Reviews (alle landingspagina's)

- De reviews komen uit Trustpilot, woordelijk overgenomen (GEOBSERVEERD `lib/testimonials.ts` 13-35). Dat is goed: het bron-label en de link staan er.
- De reviews noemen "Adam" (regels 43, 49, 61, 109, 127 en meer). De pagina's zeggen "HBO-student". Een bezoeker die beide leest, ziet twee verschillende verhalen. Dat is het grootste vertrouwensrisico op de site.
- Regel 55: "weer TV kunnen kijken met ondertiteling". Dat klinkt als een reparatie. Tv-reparatie doet de eigenaar niet (`besluiten.md`, 6 dec). Dit is een tekstvraag voor de tekstschrijver, geen wijziging nu.

---

## (b) Bezwaren zonder antwoord, en vertrouwen dat niet klopt

| Bezwaar | Antwoord op de pagina | Bewijsniveau |
|---|---|---|
| "Wie komt er bij mij?" | Een "HBO-student", zonder naam, zonder foto. Reviews noemen Adam. | GEOBSERVEERD |
| "Wat kost het totaal?" | Nergens op de landingspagina's. Alleen op /faq en /waarom-ons. | GEOBSERVEERD |
| "Is het eerlijk, als het niet lukt?" | Ja, een belofte op /tarieven en in de FAQ, maar niet op de landingspagina's zelf | GEOBSERVEERD |
| "Wat kost afzeggen?" | "Gratis tot 24 uur." Wat er daarna gebeurt, staat alleen in de voorwaarden (€43,50). Open besluit 10 | GEOBSERVEERD |
| "Komen ze binnen een uur?" | "Bellen we u meestal binnen een uur terug." Geen meting. Eén persoon, geen wachtrij | AFGELEID (nog niet gemeten) |
| "Is het goedkoper?" | "Goedkoper dan andere aanbieders" staat er. Dat klopt niet (€56 tegen €44,97) | GEOBSERVEERD + `kennis/concurrenten.md` |
| "Is dit een echt bedrijf?" | KvK en btw in de footer en op de bevestiging. KvK 91310318 | GEOBSERVEERD |
| "Hoe weet ik dat het veilig is?" | Geen naam, geen foto, geen legitimatie. Oplichting is de grootste angst van 55+ (`kennis/doelgroep.md`) | AFGELEID (bron in doelgroep.md) |

Vooral voor de 55+-bezoeker speelt de angst om opgelicht te worden. Een onbekende die komt, zonder naam of foto, past bij wat oplichters doen. Een naam, een gezicht en "dezelfde persoon" zijn daarom belangrijker dan elke andere zin op de pagina. De eigenaar wil geen naam en foto op de site (`besluiten.md`, 6 dec). Dat is zijn besluit. Ik stel het niet terug. Ik stel wel voor om in januari één test te doen met een "ik" in plaats van "wij", na zijn akkoord.

---

## (c) Volgorde van de secties

Volgorde op `/student-aan-huis` en `/computerhulp-aan-huis` (GEOBSERVEERD `app/*/page.tsx`):

1. Hero: H1, tekst, belknop, afspraakknop, pillen, foto
2. Diensten (`ServicesSection`)
3. Comfort-blok (`ComfortSection`)
4. Reviews (`TestimonialsSection`)
5. **Prijs** (`PricingSection`), op 3997-4030 px
6. Werkwijze in 4 stappen (`HowItWorksSection`)
7. Wie komt er (alleen student-pagina) of voordelen
8. Plaatsen
9. FAQ
10. Afsluitende belknop

De bezoeker van 55+ wil eerst weten: wie, wat kost het, hoe snel, wat als het niet lukt, en dan pas "wat kan u helpen". Nu komt de prijs na zes schermen. Dat is de volgorde van een dienst, niet van een besluit. Het ontwerpadvies sluit hierbij aan: de prijs een blok omhoog, zoals V-16 en Fase 3, punt 5 al voorstellen.

De telefoonknop staat op regel 1 van de hero, zoals de regel van het kantoor vraagt. Dat is goed.

---

## (d) Het formulier

Bron: `components/AfspraakForm.tsx` (bevroren besluit V-10, live sinds 6 dec 23:04).

- **Stappen:** 1 scherm. Dat is wat het besluit vraagt.
- **Velden:** 7 zichtbare velden, allemaal verplicht: naam, telefoonnummer, e-mail, straat en huisnummer, postcode, woonplaats, "Waar gaat het om?" (regel 62). Plus een verborgen lokveld `controle`, dat voor bots is (regels 552-559).
- **Validatie:** bij het verlaten van een veld (regel 187-191) en bij het versturen (regels 246-260). Een foutmelding staat onder het veld, en bij versturen gaat de pagina naar de eerste fout. Dat is goed.
- **Fout die bezoekers tegenhoudt:**
  - "Waar gaat het om?" moet minimaal 10 tekens zijn (regel 71). "Printer" of "Wifi" is te kort en wordt geweigerd. Een 55+-bezoeker typt dan niets, en vindt de melding onduidelijk. Dit is een regel die de bezoeker tegenhoudt. Dit mag nu aangepast worden (C-6).
  - Het e-mailveld heeft de hulptekst "Hier sturen we alleen de bevestiging van uw aanvraag naartoe" (regel 490). Het is verplicht (16 nov, besluit). Ik laat dat staan, maar het is de grootste drempel voor wie geen e-mail gebruikt. Dat is een besluit van de eigenaar.
  - Op 360 px overlapt de cookiemelding het e-mailveld (GEMETEN). Dat maakt het formulier onbruikbaar voor wie net gescrold heeft (C-1).
- **Na versturen:** de server geeft een antwoord, de conversie gaat af, en de bezoeker gaat naar `/afspraak-bevestiging` (regels 308-347). Een storing toont een melding met het telefoonnummer. Dat is goed.
- **Wat ik niet weet:** hoeveel mensen het formulier starten en stoppen. Daar is geen meting van, en ik heb het niet ingestuurd.

---

## (e) Voorstellen

Per voorstel: wat, waarom, verkeer dat het raakt, meting, en of het nu mag of pas na 3 januari 2027. Eén wijziging tegelijk op de landingspagina's.

### Nu mag (fouten die bezoekers tegenhouden, of schrappen van onware zinnen)

**C-1. Cookiemelding niet over het formulier (fout die bezoekers tegenhoudt).**
- Bewijs: GEMETEN op 360×640 op `/afspraak-maken`, na 60 px scroll, de melding ligt over het e-mailveld (screenshot). Oorzaak: `components/CookieConsent.tsx` regel 94 (`fixed inset-x-0 bottom-0`) en `globals.css` (`data-scrolled`). Het formulier heeft geen extra onderruimte.
- Voorstel: op `/afspraak-maken` voeg je onderaan het formulier ruimte toe gelijk aan de hoogte van de melding, zodat het veld boven de melding kan scrollen. Of: op deze pagina de melding als gewone kaart boven de knoppen tonen.
- Verkeer: alle klikken op `/afspraak-maken`, dat is het eindpunt van elk landingspagina-bezoek. Ongeveer 670 klikken per 4 weken op de landingspagina's (GEMETEN, `meting.md`).
- Meten: het overlapt niet meer op 360, 375 en 390 px (GEMETEN). Daarna blijven de formulier-tellingen (Ads, apparaat, mailbox) in de gewone meting. Dit is een meetbreuk, dus noteer hem in `experimenten.md`.
- Uitvoerder: ontwikkelaar, na akkoord eigenaar (bevriezing: uitzondering "fout die bezoekers tegenhoudt").

**C-2. Onware zin: "Waar gaat het om?" minimum 10 tekens (fout die bezoekers tegenhoudt).**
- Bewijs: GEOBSERVEERD `AfspraakForm.tsx` 71.
- Voorstel: minimum verlagen naar 3 tekens of de regel weghalen. Een lege of te korte melding wordt dan niet geweigerd.
- Meten: aandeel formulieren dat bij "Waar gaat het om?" een foutmelding krijgt (server- en browserlog, als de ontwikkelaar die kan halen). Daarnaast het formulier-totaal.
- Uitvoerder: ontwikkelaar.

**C-3. Schrappen van onware zinnen (akkoord van de eigenaar nodig, geen nieuwe belofte).**
- Wat weg moet, per bewijs:
  - "Waarom zijn jullie goedkoper dan andere aanbieders?" en "Zijn jullie ook goedkoper dan de computerwinkel?" op `/waarom-ons` (regels 187, 190). Niet aangetoond; Computerredder is goedkoper dan wij bij het eerste bezoek (`kennis/concurrenten.md`).
  - "Elke student is door ons persoonlijk gesproken en ingewerkt" en "zowel hbo als wo" op `/student-aan-huis` (regel 122, 225) en in de landingspagina's.
  - "Onze HBO-student komt bij u thuis" op `/afspraak-maken` (regel 29).
  - "Bij ons komt altijd een HBO-student langs" op `/tarieven` (regel 137).
  - Het woord "HBO" in de pillen van de landingspagina's (`student-aan-huis` regel 165; `computerhulp-aan-huis` regel 200). De eigenaar is geen hbo-student (`besluiten.md`, 6 dec). Dit is de grootste vraag.
- Let op: de eigenaar heeft op 6 dec gezegd dat "HBO-student" op 100+ pagina's pas na 3 jan wordt aangepakt. Dat geldt voor de rest van de site. Voor de landingspagina's (in de bevriezing) vraag ik om akkoord voor het schrappen, zonder nieuwe tekst.
- Verkeer: de landingspagina's, ongeveer 670 klikken per 4 weken.
- Meten: vertrouwen is niet direct te meten. Volg het aandeel beltikken en formulieren per paginatype, met 4 weken per blok.
- Uitvoerder: tekstschrijver (de tekst), ontwikkelaar (de code), na akkoord eigenaar.

**C-4. Afzegregel en toezegging van "binnen een uur" controleren.**
- Bewijs: `/afspraak-maken` zegt "gratis tot 24 uur" (regel 13). `/voorwaarden` regel 108 zegt €43,50 bij annuleren binnen 24 uur. Open besluit 10 vraagt om dat op te lossen.
- Voorstel: geen wijziging nu. De eigenaar beslist. Daarna de zin op `/afspraak-maken` aanpassen zodat hij klopt met de voorwaarden, en de €43,50 benoemen. Dat is eerlijk en voorkomt een latere klacht.
- Ook: "meestal binnen een uur terugbellen" is niet gemeten. De eigenaar zegt zelf of hij dat haalt.
- Meten: aantal afzeggingen en de reactie van de eigenaar; niet met de site te meten.

### Pas na 3 januari 2027 (één wijziging tegelijk, 4 weken per stap)

Bevriezing loopt tot 3 jan (`experimenten.md`). De eigenaar heeft op 12 nov besloten dat de prijs niet in de hero staat. Dat besluit blijft staan. Ik draai het niet terug; ik stel een eigen test voor.

**C-5. Prijsregel boven de vouw (ACM-vorm), als eerste stap na de meting.**
- Bewijs: prijs op 3997 px (student) en 4030 px (computerhulp) op 360 px (GEMETEN). Geen tarief in de hero sinds 12 nov (`besluiten.md`).
- Voorstel: één regel onder de hero-knoppen: "€56 voor het eerste bezoek van 3 kwartier, inclusief €12,50 voorrijkosten en btw. Daarna €14,50 per kwartier." Dat is de vaste zin uit `besluiten.md` (prijs en ACM).
- Verkeer: alle landingspagina-bezoekers, ongeveer 670 klikken per 4 weken.
- Berekening (AFGELEID): om een verdubbeling van 4,2% naar 8,4% met 80% zekerheid aan te tonen heb je ongeveer 520 klikken per groep nodig. Dat is bij 670 klikken per 4 weken ongeveer 6 weken voor een A/B-test. Daarom doen we één wijziging tegelijk, zonder A/B: vergelijk 4 weken voor en 4 weken na, en sluit de eerste 3 dagen uit (`meting.md`).
- Meten: aandeel beltikken en formulieren per paginatype, op telefoon, met het belregister erbij (`meting.md`, "wat we nog missen").
- Uitvoerder: ontwikkelaar, na akkoord eigenaar.

**C-6. Prijsblok omhoog, direct na de hero (Fase 3, punt 5).**
- Bewijs: het prijsblok staat op regel 201 van `student-aan-huis` en regel 230 van `computerhulp-aan-huis`, na de reviews.
- Voorstel: `PricingSection` na `ServicesSection`, vóór de reviews.
- Meten: zoals C-5. Doe dit niet tegelijk met C-5 (één wijziging per periode).

**C-7. Naam en gezicht van de persoon, als test.**
- Bewijs: geen naam of foto op de site. Reviews noemen Adam (`lib/testimonials.ts`). De eigenaar heeft het op 6 dec afgewezen. Dit is zijn besluit.
- Voorstel: als hij het later wil, een test met een "ik" en een foto met een klant, met toestemming. Pas na zijn akkoord.
- Meten: beltikken en formulieren op de landingspagina, 4 weken.

**C-8. Het totaal van €56 op de landingspagina's.**
- Bewijs: het totaal staat alleen op `/faq` en `/waarom-ons` (GEOBSERVEERD). Open besluit 12 en het besluit van 6 dec botsen. Ik laat het besluit aan de eigenaar.
- Voorstel: als de eigenaar akkoord geeft, de vaste ACM-zin uit C-5 gebruiken. Dat is hetzelfde als C-5.

### Niet voorstellen

- Het bundel-terugdraaien van 12-16 nov: volgens de controle (6 dec) was het geen terugkeer naar de gemeten stand (`besluiten.md`, open besluit 1). Ik adviseer het niet.
- Een pop-up of een "terugbel-knop" die de meting kan storen: eerst C-1 en C-5.

---

## Wat ik niet kon meten

- Het aantal formulieren dat wordt gestart en afgebroken (geen meting).
- Het gedrag na 4 december (de tellingen zijn daarna anders, `meting.md`).
- Of de telefoon wordt opgenomen en hoe snel (belregister niet ingezien).
- Het volledige formulier met een echte invulling: niet ingestuurd, zoals de regels vragen.
- Desktop-meting: niet gedaan. De opdracht vraagt om de telefoon.

## Bronnen

- Code: `app/student-aan-huis/page.tsx`, `app/computerhulp-aan-huis/page.tsx`, `app/afspraak-maken/page.tsx`, `app/afspraak-bevestiging/page.tsx`, `app/tarieven/page.tsx`, `app/waarom-ons/page.tsx`, `components/AfspraakForm.tsx`, `components/CookieConsent.tsx`, `components/sections/Hero.tsx`, `components/sections/PricingSection.tsx`, `components/sections/HowItWorksSection.tsx`, `components/sections/TestimonialsSection.tsx`, `lib/testimonials.ts`, `lib/constants.ts`, `app/voorwaarden/page.tsx`
- Kennis: `kantoor/README.md`, `kantoor/kennis/regels.md`, `kantoor/kennis/bedrijf.md`, `kantoor/kennis/doelgroep.md`, `kantoor/kennis/meting.md`, `kantoor/kennis/concurrenten.md`, `kantoor/besluiten.md`, `kantoor/experimenten.md`, `kantoor/voorstellen.md`
- Metingen: live site op 360×640, 11 dec 2026 (GEMETEN)
