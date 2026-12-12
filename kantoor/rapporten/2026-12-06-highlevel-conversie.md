# Conversie op hoofdlijnen, na de livegang van 6 december 2026

Door de conversiespecialist. Ik heb alleen gekeken en niets veranderd. Ik heb geen formulier verstuurd.

**Gecontroleerd op de live site, na `b1f4675`:**
- de Ads-pagina's `/student-aan-huis`, `/student-aan-huis-den-haag`, `/computerhulp-aan-huis`, `/computerhulp-aan-huis-leiden` en `-capelle-aan-den-ijssel` (de langste kop);
- `/afspraak-maken`, `/afspraak-bevestiging` en `/tarieven`;
- op 360×640 en 1366×768, met de cookiemelding open.

Wat al in de rapporten van vandaag staat, herhaal ik niet.

## Blokkerende fouten na de livegang
**Geen.** Wat ik heb gecontroleerd:
- **Het formulier.** Het staat op één scherm, met 7 verplichte velden. Elk veld heeft een label, de juiste soort toetsenbord en autofill. Het lokveld staat echt buiten beeld.
- **De controles.** Browser en server toetsen telefoon en e-mail op dezelfde manier. Kan de server even niet, dan gaat de aanvraag zonder token toch door.
- **Na het versturen.** De conversie telt op het antwoord van de server. Daarna volgt de bedankpagina.
- **De techniek.** Beide API's staan live (405 op GET). Er zijn geen fouten in de console.
- **Doorsturen.** `/website-laten-maken` gaat netjes door naar `/diensten`.

**Bijna blokkerend: de cookiemelding (staat open, A5 van vandaag).**
- Op 360 px ligt de melding (y 550-640) over de knop "Afspraak maken" op de stadspagina met de langste kop (Capelle, 542-605).
- Op `/afspraak-maken` ligt hij over het e-mailveld (604-667).
- Zolang de melding openstaat, is de vaste belbalk onderin verborgen.

Dit mag tijdens de bevriezing gerepareerd worden.

## Scorekaart
| Onderdeel | Oordeel | Bewijs |
|---|---|---|
| Eerste indruk | **goed** | De kop sluit aan op de zoekterm, en de belknop staat op 316-470 px, ruim boven de vouw. |
| Vertrouwen | **matig** | De reviews zijn echt en noemen "Adam", maar ze staan pas op ±3.000 px. En de pagina zegt dat er "HBO-studenten" komen. |
| Prijs | **slecht** | Het eerste bedrag staat op ±4.000 px (6 schermen). De advertenties noemen sinds vandaag ook geen prijs meer. |
| Belknop | **goed** | Hij is overal de eerste knop, staat in de vaste balk, en de header toont op de computer "Bel 085-8002006". Op `/tarieven` en `/afspraak-maken` staat op de telefoon alleen een icoon boven de vouw. |
| Formulier | **goed** | Eén scherm, met duidelijke foutmeldingen en een sprong naar het eerste foute veld. E-mail is verplicht en er is geen veld "voor wie is de hulp". |
| Mobiel | **matig** | Er schuift niets opzij (360 = 360). Maar de pagina's zijn 11.500-12.700 px lang, en de cookiemelding dekt een knop af. |
| Eerlijkheid tekst | **slecht** | Zie hieronder. |

**Eerlijkheid van de tekst: wat nu live staat en niet klopt.** Dit mag tijdens de bevriezing weg, met akkoord van de eigenaar.
- **"HBO-student(en)".** Dit staat op elke landingspagina:
  - in de hero: "een HBO IT-student die het oplost";
  - in de pil "Betrouwbare HBO-studenten";
  - in de paginatitel "HBO-student, geen abonnement".

  Op `/student-aan-huis` en de Den Haag-pagina staat ook "U krijgt vooraf de naam van de student". De eigenaar is geen hbo-student en doet alles zelf.
- **`/tarieven`.** Hier staat in een vraag "Bij ons komt altijd een HBO-student langs", en "€43,50 totaal".
  - Het totaal van €56 is vandaag weggehaald. Daardoor is "€43,50 totaal" nu het enige totaal op de pagina.
  - Volgens `regels.md` mag die zin nooit gebruikt worden, want de voorrijkosten horen in de prijs (ACM).
  - "€43,50" zonder "totaal" staat ook op `/faq`, `/contact` en `/diensten/tv-installatie`.
- **`/afspraak-maken`.** Hier staat "altijd dezelfde dag" terugbellen. Dat kan niet bij een aanvraag na 22:00 uur.
- **`/afspraak-bevestiging`.** Hier staat "Onze HBO-student komt", en "Probleem opgelost" als vaste stap 3.
- **`/over-ons`.** Hier staan "Ons team: HBO-studenten van hogescholen en universiteiten" en "Onze garanties".

## De 3 grootste hefbomen na 3 januari
1. **De prijs in het eerste scherm, in één regel.** Gebruik de ACM-zin met €56 en "meestal binnen 24 uur", onder de knoppen.
   - Prijszoekers converteren het best ("student aan huis kosten": 10 conversies op 96 klikken).
   - De advertentie geeft geen prijs meer, dus de pagina moet het nu doen.
   - **Meten:** de CVR van de Ads-pagina's, 4 weken voor en na.
2. **Laat zien wie er echt komt.** "Adam, die u ook in de reviews ziet", in plaats van "onze HBO-studenten". Zet een paar reviews hoger, direct na de hero.
   - Dit maakt de tekst eerlijk en geeft meer vertrouwen in één keer.
   - Een foto is niet nodig als de eigenaar die niet wil.
   - **Meten:** de CVR per 4 weken. Geen gelijktijdige A/B-test: daarvoor is er te weinig verkeer (±25 aanvragen per week).
3. **Gemiste oproepen opvangen.** Bijvoorbeeld een voicemail met "ik bel u vandaag terug".
   - 60-70% van de conversies is een beltik, en de eigenaar staat vaak bij een klant.
   - Dit raakt de site niet, en mag dus ook nu al.
   - **Meten:** de gemiste oproepen per week in de telefoon.

## Wat niet te doen
- **Tot 3 januari niets veranderen aan de landingspagina's of het formulier,** behalve de cookiemelding en het schrappen van onware zinnen. Anders is V-10 niet te beoordelen.
- **Niet ook nog e-mail vrijwillig maken, het terugbelformulier terugzetten of een "voor wie"-veld toevoegen.** Dat zijn drie tests. Doe ze na januari één voor één, niet in een bundel.
- **Geen gelijktijdige A/B-test.** Bij dit verkeer duurt een test maanden. Werk met blokken van 4 weken voor en na.
- **De Ads-cijfers van na 4 december niet vergelijken met september zonder de meetbreuk te noemen.** Sinds `ClickIdKeeper` telt de meting anders.
- **De TV-groep apart beoordelen,** dus buiten V-10 houden.
- **"Goedkoper", "telefonisch opgelost" en prijzen niet terugzetten in de advertenties.**

## Samenvatting
Er zijn na de livegang geen blokkerende fouten gevonden. Het formulier op één scherm werkt volgens de code en de live controle, en de conversie telt op het antwoord van de server.

Wel bijna blokkerend: de cookiemelding ligt op 360 px over de afspraakknop (Capelle) en over het e-mailveld. Dat mag nu gerepareerd worden.

Het grootste probleem is de eerlijkheid van de tekst:
- elke landingspagina zegt "HBO-student", en twee beloven "de naam van de student";
- `/tarieven` zegt nu alleen "€43,50 totaal", omdat het totaal van €56 weg is (ACM-risico);
- het formulier belooft "altijd dezelfde dag";
- de bevestigingspagina belooft "Probleem opgelost".

Die zinnen schrappen mag nu, met akkoord van de eigenaar.

Scorekaart: eerste indruk, belknop en formulier zijn goed. Vertrouwen en mobiel zijn matig. Prijs en eerlijkheid zijn slecht.

Na 3 januari: de prijs in het eerste scherm, Adam en de reviews hoger in plaats van "studenten", en een voicemail voor gemiste oproepen.
