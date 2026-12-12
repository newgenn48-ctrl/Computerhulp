# Voorstellen die wachten op de eigenaar

De teamleider houdt deze lijst bij, op volgorde van verwachte winst per moeite. Een voorstel gaat na het besluit naar `besluiten.md`.

Vorm per voorstel:

```
### V-<nummer>: <titel>
- Probleem:
- Bewijs (GEMETEN / GEOBSERVEERD / AFGELEID):
- Voorstel:
- Verwachte opbrengst (klussen of euro's per maand, met aanname):
- Moeite:
- Risico:
- Meten: wat, hoe lang, en wanneer het oordeel valt
- Wie voert uit:
```

---

# Plan van 11 december 2026 (concept, na controle)

Bron: acht rapporten van 11 dec (`rapporten/2026-12-11-*.md`) en de controle (`rapporten/2026-12-11-controle.md`, 24 afgekeurde punten). Niets is doorgevoerd. Het economierapport gaat terug: E-1 is een kringredenering en de basislijn bevat spookconversies.

## Eerst drie correcties op het eerdere beeld
1. **De honeypot vervuilt de meting.** Bij een ingevuld verborgen veld ging er al sinds april 2026 geen mail uit (`add87cb`). Op 12 nov verdwenen alleen de spookconversies in Ads (`4eb43b6`). De basislijn van 8,9-9,4% is dus te hoog. Het mailverlies loopt van april tot 4 dec. Het meetplan (M-1) gaat vanaf september, niet vanaf 12 nov.
2. **Ads staat uit door de eigenaar (vakantie, bevestigd 11 dec).** Het log zegt nog "zet al de ads aan" (6 dec). De proeven met oordeel op 3 jan lopen daardoor niet. Een herstart krijgt een eigen meetvenster: startdag, 3 dagen niet meetellen, daarna 28 dagen.
3. **€56 staat nog op /waarom-ons en /faq**, terwijl het besluit van 6 dec zegt dat het weg moet. Besluit 12 spreekt zichzelf tegen. Zolang het niet is beslist, laat /tarieven alleen losse bedragen zien. Dat is precies het ACM-risico.

## Nu, na akkoord van de eigenaar (schrappen of een fout, geen nieuwe belofte)
- De zinnen "goedkoper", "geen dure monteurs" en "Bij spoed vaak nog dezelfde dag" van /waarom-ons (vraag 6). Dat geldt ook voor de FAQ-variant.
- De zin over de verzekering in /voorwaarden, tenzij er een polis is (vraag 7).
- /afspraak-maken:29: "Onze HBO-student … lost het op" wordt "Uw computerhulp komt bij u thuis". Die vervanging is al goedgekeurd voor de bevestigingspagina.
- "(… totaal)" uit de schema-tekst van de pagina's die niet bevroren zijn (S-2, aangepast). De schema-tekst op /computerhulp-aan-huis valt onder de bevriezing.
- De "opgelost"-zin over tv op de dienstpagina's (T-8, alleen /diensten).
- Buiten de site, alleen lezen: M-1 (de mailbox tellen vanaf september, vraag 9), M-3, M-5, M-9, en het Bedrijfsprofiel nakijken (vraag 10).

## Nu, na ja op de inhoud, op niet-bevroren pagina's
- S-3, S-5 (let op: "de eigenaar belt na afloop" mag pas na bevestiging, vraag 11), S-9.
- O-1 en O-2: "u belt zelf" en wie er komt en wanneer. Eerst bevestigen dat u nooit ongevraagd belt.

## Na 3 januari 2027, één per keer, 4 weken per stap
- Landingspagina's: C-2 (minimaal 10 tekens, nu niet aanpassen: dat breekt de meting van V-10), C-5, C-6, C-7.
- Ontwerp: D-1 alleen na de bevriezing, of nu met een nieuwe bestandsnaam en alleen op /diensten. D-2 tot en met D-5.
- Tekst: T-1, T-2 en T-4 op landingspagina's en stadspagina's.
- SEO: S-2d, S-6 voor de stadspagina's, S-7, S-8, S-12. De LocalBusiness per stadspagina (S-6) is in strijd met de regel "één bedrijfsentiteit" en hoort daar.
- Meting: M-4.

## Eerst bewijs
- C-1 (cookiemelding): kan een bezoeker een veld of de knop Versturen echt niet bereiken? Eén schermafbeelding op één scrollpositie is niet genoeg.
- Het ACM-citaat over "naast de prijs hoogstens één los bedrag" (onderzoek, c5). Pas het citaat met paginanummer daarna in een plan zetten.

## Tegen (tenzij de eigenaar anders beslist)
- "€56 terug" als schrapping of zonder akkoord.
- De "HBO"-pills nu weghalen zonder nieuw besluit.
- E-1 zoals geschreven (Ads pauzeren tot CVR 5%).

## Open vragen aan de eigenaar (ja/nee)
1. Bent u hbo-student?
2. Zo nee: mag "HBO" vóór 3 jan van de landingspagina's en uit de advertenties? (263 van 265 advertenties)
3. Campagne gepauzeerd: beantwoord door de eigenaar (vakantie, 11 dec).
4. Moet Ads vóór 3 jan weer aan, zodat de proeven en V-10 te meten zijn?
5. Mag "€56 voor het eerste bezoek van 3 kwartier, inclusief €12,50 voorrijkosten en btw" terug op /tarieven? (advies: ja, ACM)
6. Mogen "goedkoper", "geen dure monteurs" en "Bij spoed vaak nog dezelfde dag" weg van /waarom-ons?
7. Heeft u een aansprakelijkheidsverzekering? (zo nee: zin uit de voorwaarden weg)
8. Valt u onder de KOR?
9. Wilt u eenmalig de "Nieuwe hulpvraag"-mails per week tellen, sinds september? (nodig om spookconversies te scheiden van echte aanvragen)
10. Mag het Bedrijfsprofiel nu worden nagekeken: aantal reviews, sterren, categorie?
11. Belt u ooit klanten die zelf geen contact zochten? (bepaalt O-1)
12. Haalt u "binnen een uur terugbellen" en "binnen 24 uur langs" meestal?
13. Mag de privacyverklaring één alinea krijgen over het advertentieklik-id (gclid, V-9)?
14. Doet u smart home en dataherstel?

---

# Plan van 6 december 2026: de hele site doorgelicht

## Stand na de antwoorden van de eigenaar (6 dec)

| Voorstel | Stand |
|---|---|
| V-1 Tellen en logboek | **Nee.** Het formulier wordt beoordeeld met GA4, op de verhouding stap 1 tegenover afronden. |
| V-2 Bedrijfsprofiel nakijken | **Nee.** |
| V-3 Ads van begin november uitzoeken | **Nee.** |
| V-4 Onware teksten eruit | **Nee.** Het team raadt het nog steeds aan, vanwege het risico op misleidende reclame en de ACM-regel. |
| V-5 "Team" en "studenten" | **Open.** De eigenaar is geen hbo-student en wil geen naam en foto op de site. De studentclaims kloppen dus niet. |
| V-6 Fouten die bezoekers tegenhouden | **Kan.** Er is nog geen akkoord. |
| V-7 Aanbod | **Ja:** thermostaat, videodeurbel, netwerkkabels, dataherstel en websites gaan eraf. **Tv blijft**, zonder reparatie. |
| V-8 Oude site doorsturen | **Ja**, er komen daar geen aanvragen binnen. |
| V-9 Privacyverklaring | **Kan.** Er is nog geen akkoord. |
| V-10 Formulier naar één scherm | **Kan**, na de GA4-check. |
| Totaal €56 op `/tarieven` | **Weg**, op verzoek van de eigenaar. Het team raadt aan het te laten staan. |
| V-11 t/m V-15 | Nog niet besproken. |
| V-16 Zoekwoord in de herozin | **Ja, klaargezet** voor januari, in de tekstbundel na de formuliermeting. De tekst staat in `rapporten/2026-12-06-hero-zoekwoord.md`. |

**Bronnen:** zeven rapporten in `rapporten/2026-12-06-*`, getoetst in `2026-12-06-controle.md`.

**Doel:** weer ±8-9% van de Ads-klikken omzetten in een aanvraag. Daarna groeien buiten de advertenties: reviews, het Bedrijfsprofiel en organisch verkeer.

**Meetmaat:** echte aanvragen per week, geteld in de mailbox en het logboek van de eigenaar. De Ads-teller telt sinds 4 december anders, dus die is niet genoeg.

## Wat we nu weten

1. **De ads leveren hetzelfde aantal klikken. Na de klik ging het mis.**
   - Formulieren vanaf de computer zakten van 9,8% naar 0,9% (p ≈ 0,0002).
   - Beltikken op de telefoon zakten van 6,9% naar 3,1%.
   - Dit is GEMETEN.
2. **De "bundel van 12-16 november" terugdraaien is geen oplossing.** Dat was het eerdere advies.
   - De prijs stond er in de goede weken ook al niet.
   - Het terugbelformulier stond er ook niet, en juist toen het er wél stond, liep het slecht.
   - De enige echte wijziging is het **formulier in twee stappen** (15 nov). Dat is de best onderbouwde verdachte, maar niet bewezen.
3. **De daling begon al rond 4-9 november.** Dat valt samen met de bodwijzigingen van 1 en 9 november. Dat moet eerst worden uitgezocht.
4. **Wie stopt na stap 1, komt binnen als mail "NIET AFGEMAAKT".** Als die mensen gewoon klant worden, lekt er misschien niets. Dan zou het terugzetten van het formulier juist kwaad kunnen doen. **Eerst tellen.**
5. **Er staan beweringen op de site die niet kloppen**, en die kunnen juridisch of voor het vertrouwen schade doen:
   - "goedkoper dan andere aanbieders";
   - "€43,50 totaal";
   - "ons team" en "onze studenten";
   - tv;
   - diensten die je misschien niet doet.
6. **Organisch:**
   - ±65% minder klikken. Het grootste deel komt door de Google-update van 10-24 november.
   - In geld is dat klein: minder dan één aanvraag per week.
   - De echte groeikans zit in reviews en het Bedrijfsprofiel. Dat profiel toont misschien geen sterren, en heeft de categorie "Computerreparatie".

---

## Fase 0: deze week tellen en nakijken, niets aan de site

### V-1: Tellen vóór elk besluit
- **Probleem:** zonder echte aantallen weten we niet of klanten wegblijven of alleen de teller anders telt.
- **Voorstel:** de eigenaar telt per week sinds 1 september:
  1. de mails "Nieuwe hulpvraag", "AFGEROND" en "NIET AFGEMAAKT", plus de telefoontjes die hij nog weet;
  2. één week lang elke gemiste oproep;
  3. vanaf nu per aanvraag één regel in het logboek: datum, hoe binnengekomen, wie (zelf of voor een ouder), werd het een klus, bedrag, "hoe vond u ons?".
- **Moeite:** ±1 uur, daarna 1 minuut per aanvraag.
- **Wie:** eigenaar. Het logboekformat komt van de data-analist.

### V-2: Bedrijfsprofiel nakijken
- **Voorstel:** de eigenaar kijkt ingelogd na:
  - hoeveel Google-reviews er zijn;
  - of er publiek sterren te zien zijn;
  - welke hoofdcategorie er staat.

  Hij maakt een schermafbeelding van "Prestaties" (oproepen, klikken, routes). Pas daarna wordt de categorie aangepast.
- **Waarom:** "31 reviews, 4,7" heeft geen bron. Concurrenten tonen sterren naast ons, wij misschien niet.
- **Wie:** eigenaar, 15 minuten.

### V-3: De Ads-kant van begin november uitzoeken
- **Voorstel:** de ads-specialist vergelijkt zoektermen, apparaten en tijden tussen 1 september - 31 oktober en 1-15 november. Alleen lezen.
- **Waarom:** daarmee zien we of de bodwijzigingen van 1 en 9 november ander publiek brachten.
- **Wie:** ads-specialist (de hoofdsessie), ±1 uur. Kan zonder akkoord, want er verandert niets.

---

## Fase 1: fouten herstellen (mag nu, raakt de Ads-meting niet)

### V-4: Onware en riskante teksten eruit
- Weg:
  - "Waarom zijn jullie goedkoper dan andere aanbieders?" (`/waarom-ons`). Dat klopt niet: Computerredder kost €44,97, wij €56.
  - "€43,50 totaal" (`/tarieven` en de dienstpagina's). Dat is geen totaal, want de voorrijkosten ontbreken (ACM).
  - "daar komt niets meer bij" (`/faq`);
  - "altijd dezelfde dag" terugbellen;
  - de kop "Onze garanties".
- **Overal dezelfde prijszin, in de vorm van de ACM:** "€56 voor het eerste bezoek van 3 kwartier, inclusief €12,50 voorrijkosten en btw. Daarna €14,50 per kwartier."
- Het totaal van €56 blijft op `/tarieven` staan. Leg dat vast als besluit.
- **Moeite:** 1-2 uur. **Wie:** ontwikkelaar.

### V-5: "Ons team" en "onze studenten" rechtzetten
- **Probleem:** de site beschrijft een team. De reviews noemen Adam en "dezelfde persoon".
- **Voorstel:**
  - Op `/over-ons`, `/faq`, `/waarom-ons`, de dienstpagina's en de klantmail: schrijven in de ik-vorm, of als "één vaste hbo-student".
  - Op de landingspagina's alleen twee onware zinnen schrappen: "Elke student is door ons persoonlijk gesproken en ingewerkt" en "zowel hbo als wo". Er komt niets nieuws bij.
- **Moeite:** 2-3 uur.
- **Hangt af van:** vraag B4.

### V-6: Fouten die bezoekers tegenhouden
- De cookiemelding ligt over het telefoonveld op `/afspraak-maken`.
- Tekst op 200%: de knoppen en balken nemen te veel scherm.
- Een belknop bovenaan `/tarieven`.
- **Moeite:** 2 uur. **Wie:** ontwikkelaar.

### V-7: Aanbod gelijktrekken met wat je echt doet
- **Tv blijft** (besluit 6 dec). Wel moeten de tv-teksten alleen beloven wat je doet: installeren, aansluiten, instellen en ophangen. Geen reparatie, en ook niet "tv doet het niet meer, wij lossen het op".
- **Weg als je ze niet doet:**
  - thermostaat;
  - videodeurbel;
  - netwerkkabels;
  - dataherstel van een kapotte schijf;
  - de pagina "website laten maken";
  - "werkplaats";
  - offertes voor bedrijven.
- De gedeelde stadsteksten wachten tot na de bevriezing. De dienstpagina's mogen nu.
- **Hangt af van:** vragen B6 en B7.

### V-8: Oude site `computergemakaanhuis.nl` doorsturen
- **Probleem:** de oude site concurreert met je eigen site. Een WordPress zonder updates is ook een veiligheidsrisico.
- **Voorstel:** elke oude pagina met een 301 naar de bijpassende nieuwe pagina.
- **Eerst:** de eigenaar zegt of er nog aanvragen via die site binnenkomen.

### V-9: Privacyverklaring tegenover de meting
- **Probleem:** sinds 4 december koppelt de site een formulier aan een advertentieklik zonder cookie. De verklaring noemt dat niet uitdrukkelijk.
- **Voorstel:** één alinea toevoegen.
- **Wie:** ontwikkelaar, na tekstvoorstel. 30 minuten.

---

## Fase 2: de enige wijziging op de landingspagina's (na Fase 0)

### V-10: Formulier terug naar één scherm
- **Bewijs:**
  - De daling van formulieren vanaf de computer valt precies samen met de twee stappen (GEMETEN).
  - Dat het formulier de oorzaak is, is AFGELEID, niet bewezen.
- **Voorstel:**
  - Eén scherm, met dezelfde veldregels als in de goede periode (e-mail verplicht, zoals nu).
  - Geen animatie bij "verminderde beweging".
  - Het klik-id gaat ook mee bij afhakers.
- **Alleen doen als:** V-1 laat zien dat de mails "NIET AFGEMAAKT" geen echte klanten worden.
- **Opbrengst:** tussen €0 en ±€500 per maand. Dat hangt af van of het formulier echt de oorzaak is.
- **Meten:**
  - op formulieren vanaf de computer, en op de mailbox;
  - 4 weken vanaf de livegang;
  - de eerste 3 dagen tellen niet mee.

  De Ads-proeven van 5-6 december lopen tot 3 januari. Die raken formulieren vanaf de computer het minst.
- **Daarna:** 4 weken niets aan de landingspagina's, de header, de belbalk, de footer, de gedeelde secties of de cookiemelding. De lijst komt in `experimenten.md`.

---

## Fase 3: na de meting, ±januari 2027, één tegelijk

Elke stap duurt 4 weken en wordt los gemeten. De volgorde is op verwachte winst:

1. **Prijs- en snelheidsregel boven de vouw,** in ACM-vorm. Meet op beltikken vanaf de telefoon.
2. **De eigenaar met naam en echte foto** (met een klant, met toestemming).
3. **De belknop zwaar in de header, en tekst bij de icoonknoppen.**
4. **Tekstbundel voor de Google-keuring, plus V-16 (zoekwoord in de herozin):** 19 plekken met reparatie- en overbeloftes, plus tv en "team" op de landingspagina's. Meet op de keuring.
5. **Volgorde van de secties.** Eerst alleen de prijs een blok omhoog. Het ontwerp- en het conversierapport spreken elkaar hier tegen.
6. **Terugbelformulier en e-mail vrijwillig.** Alleen als het logboek erom vraagt.

## Doorlopend, buiten de site (de grootste groei op lange termijn)

### V-11: Reviewroutine na elke klus
- **Voorstel:**
  - Na elke klus een WhatsApp met één link naar Google-reviews.
  - Vraag het iedereen. Geef geen beloning.
- **Opbrengst:** +12-16 reviews per maand, AFGELEID. Ter vergelijking: Digibuddy heeft er 465, Studentaanhuis ±2.800.
- **Moeite:** 1 minuut per klus. **Wie:** eigenaar. Het berichtje komt van de tekstschrijver.

### V-12: Bedrijfsprofiel actief maken
- **Voorstel:**
  - de juiste categorie (na V-2);
  - diensten en werkgebied invullen;
  - wekelijks een bericht;
  - op elke review antwoorden;
  - een UTM-link, zodat we het kunnen meten.
- **Wie:** eigenaar, met teksten van het team.

### V-13: Voicemail met een terugbelbelofte
- **Probleem:** je werkt alleen. Wie je niet bereikt, is weg.
- **Voorstel:** een voicemail met de tekst "ik bel u vandaag terug". Kost niets en raakt de site niet.
- **Eerst:** V-1, punt 2: één week gemiste oproepen tellen.

### V-14: Werken per regio en een vervolgafspraak
- **Voorstel:**
  - Plan per dag één regio. Dat scheelt reistijd: nu kosten 6-7 klussen 12-14 uur.
  - Bied na elke klus een vervolgafspraak of een jaarlijkse controle aan. Geen abonnement.
- **Wie:** eigenaar.

### V-15: Organisch, na de bevriezing
- 32 studentstadspagina's op noindex (stap 1).
- Pagina "Hulp regelen voor uw vader of moeder".
- Kennisbankpagina's per probleem: uitleg tot het punt dat iemand belt.
- Tien stadspagina's met echte lokale inhoud, één per keer.

## Niet doen, of nog niet
- **Bundel 12-16 nov terugdraaien:** TEGEN. Zie boven.
- **"Is dit oplichting?" als dienst in Ads:** TEGEN. Dat is het strengste deel van het tech-supportbeleid van Google.
- **Prijsmodel "eerste uur €69":** TEGEN, voor nu.
- **Prijsmodel "€17,50 per kwartier, geen voorrijkosten":** pas na de meting, met het logboek over hoe lang een bezoek duurt.
- **Bericht aan alle oud-klanten:** EERST BEWIJS. Volgens de Telecommunicatiewet mag het alleen als ze bij het geven van hun nummer op afmelden zijn gewezen.
- **Trustpilot-score terug boven de vouw:** alleen met een nieuw besluit en als losse test.

## Andere risico's om na te kijken
- "Student aan huis" is de naam van de marktleider. Laat in het merkenregister (BOIP) nakijken of die naam beschermd is.
- Btw en KOR: valt de eigenaar onder de kleineondernemersregeling? Dat verandert elke rekensom.
