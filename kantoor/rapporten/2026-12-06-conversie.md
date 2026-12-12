# Conversie: van klik tot aanvraag, 6 december 2026

Opgesteld door de conversiespecialist. Opdracht van de eigenaar (6 dec): "doe een diepgaande analyse naar de hele website … ik wil dat alles perfect is … en hoe een landingpagina moet zijn die via google ads wordt geadverteerd."

Er is niets veranderd. Er is niets gecommit en er is geen formulier verstuurd.

**Bronnen:**
- Google Ads via Windsor, account 534-269-8180, per dag, week, apparaat en conversieactie, 1 sep t/m 5 dec 2026;
- `git log` en `git show` van 28 okt t/m 5 dec;
- de code in `app/`, `components/` en `app/api/afspraak/`;
- de live site, gemeten op 360×640 en 1366×768, met en zonder cookiemelding.

**Bewijsniveaus:** GEMETEN, GEOBSERVEERD en AFGELEID, zoals in `kantoor/README.md`.

---

## 1. De kern in vijf zinnen

1. **Drie van de vier "wijzigingen van 12-16 november" waren op de Ads-landingspagina's geen wijziging.**
   - De prijs stond al sinds 16 september niet meer in de hero van die pagina's.
   - E-mail was al sinds april verplicht.
   - Het terugbelformulier stond er van 24 oktober tot 12 november ook al niet op.

   In die laatste periode was de conversieratio 9,2%. (GEOBSERVEERD in git, GEMETEN in Ads)
2. **De daling zit op twee plekken, niet overal.**
   - Formulieren vanaf de computer: van 9,8% naar 0,9% van de klikken.
   - Beltikken op de telefoon: van 6,9% naar 3,1%.
   - Formulieren vanaf de telefoon dalen níet. Die stegen zelfs licht, van 1,5% naar 2,5%. (GEMETEN)
3. **De enige echte wijziging in het pad naar het formulier is het formulier in twee stappen (15 nov).** Wie stap 1 invult en daarna afhaakt, komt wel als mail "NIET AFGEMAAKT" bij de eigenaar binnen. Maar die telt nooit als conversie. Een deel van de "daling" kan dus een telling zijn, geen verloren klant. (GEOBSERVEERD in de code)
4. **De beltikken dalen al sinds september** (49 → 32 → 24 per maand). Van 12 tot 24 november waren ze ook deels onzichtbaar door de meting. Na 24 november herstelden ze niet. Dat is geen gevolg van het formulier. (GEMETEN)
5. **Advies:**
   - Stap 0: tel eerst de mails "NIET AFGEMAAKT" en de gemiste oproepen. Dat kost niets.
   - Zet daarna alleen het formulier terug naar de stand van 11 november. Dat is de enige bewezen terugdraaiing.
   - De prijsregel, het terugbelformulier en e-mail vrijwillig zijn tests, geen terugdraaiing. Die komen daarna, één voor één.

Dit spreekt het advies in `besluiten.md` (open besluit 1) en `rapporten/2026-12-06-ads-en-data.md` deels tegen. Het bewijs staat in hoofdstuk 3.

---

## 2. Het pad, per bezoeker

Alle maten zijn GEMETEN op de live site. De cookiemelding stond open, zoals bij een nieuwe bezoeker.

### Wat er boven de vouw staat (360×640)

| Pagina | H1 | Belknop (y) | Afspraakknop (y) | Cookiemelding (y) | Eerste bedrag (y) | Reviews (y) |
|---|---|---|---|---|---|---|
| `/student-aan-huis` | Student aan huis | 316-376 | 388-451 | 550-640 | 4.027 (6,3 schermen) | 2.979 |
| `/student-aan-huis-den-haag` | Student aan huis Den Haag | 352-412 | 424-487 | 550-640 | 4.093 | 3.045 |
| `/computerhulp-aan-huis` | Computerhulp aan huis | 378-439 | 451-513 | 550-640 | 4.061 | 3.013 |
| `/computerhulp-aan-huis-den-haag` | Computerhulp aan huis Den Haag | 378-439 | 451-513 | 550-640 | 4.093 | 3.045 |
| `/computerhulp-aan-huis-capelle-aan-den-ijssel` (langste kop) | 3 regels | 470-530 | **542-605** | **550-640** | | |

**Op de computer (1366×768, `/computerhulp-aan-huis-leiden`):**
- de belknop en de afspraakknop staan op 435-497;
- het eerste bedrag staat op y = 3.463;
- de pagina's zijn 11.500 tot 13.500 px lang op de telefoon (18 tot 21 schermen).

### Bezoeker 1: een senior van 72 op een telefoon van 360 breed, zocht "student aan huis den haag"

Ze komt op `/student-aan-huis-den-haag`.

| Moment | Wat ze ziet | Afhaakpunt? |
|---|---|---|
| 0-5 s | De kop "Student aan huis Den Haag" sluit precies aan op haar zoekterm. Daaronder een grote blauwe belknop. Ook met de cookiemelding open blijven beide knoppen vrij. | Nee. Dit is goed. |
| 0-5 s | Er staat niet wat het kost, en niet hoe snel iemand komt. "Meestal binnen 24 uur" staat in de computerhulp-variant wél in de hero, maar in de student-variant niet. Ook staat er geen beoordeling. | **Ja (A3, A4).** |
| Scrollen | Na de diensten en het comfortblok komen pas de reviews (4,7 schermen) en de prijs (6,4 schermen). | **Ja (A3).** |
| "Wie komt er" | De pagina belooft: "U krijgt vooraf de naam van de student". Volgens de eigenaar doet hij alle klussen zelf. | **Risico (A6).** Een belofte die niet klopt, kost vertrouwen bij het eerste bezoek. |
| Bellen | Ze tikt op "Bel 085-8002006" en de tik telt als conversie. Maar de eigenaar werkt alleen en staat vaak bij een klant. Hoeveel oproepen onbeantwoord blijven, weet niemand. | **Onbekend, mogelijk het grootste lek (A1).** |
| Liever niet bellen | Ze heeft geen terugbelknop op de pagina. Ze moet naar `/afspraak-maken`. Daar ligt de cookiemelding (550-640) over het veld Telefoonnummer (545-608). Daarna moet ze een e-mailadres invullen. | **Ja (A5, A7).** |

### Bezoeker 2: een dochter van 50 op een laptop, 's avonds, zocht "computerhulp aan huis leiden"

Ze komt op `/computerhulp-aan-huis-leiden`.

| Moment | Wat ze ziet | Afhaakpunt? |
|---|---|---|
| 0-5 s | Een kop die aansluit, de belknop en de afspraakknop. Op een laptop doet de belknop meestal niets. Daarom telt de site een tik op de computer bewust niet als conversie. | Nee. |
| Vergelijken | Ze zoekt bewijs: reviews, wie er komt, de prijs. Dat staat pas op ongeveer 3.000-3.500 px, onder de diensten en het comfortblok. | **Ja (A3).** |
| Formulier | Stap 1 vraagt "Uw naam" en "Telefoonnummer". Er is geen veld om te zeggen dat de hulp voor haar vader is. Vult ze haar eigen gegevens in of de zijne? Stap 2 vraagt dan het adres van haar vader. | **Ja (A2).** |
| Formulier | De cookiemelding rechtsonder (x 911-1327, y 632-744) ligt over het rechterdeel van het e-mailveld. De knop "Volgende" staat op y 924-985, onder de vouw van 768. | Klein (A5). |
| Na stap 1 | Zonder haar adres komt er geen conversie. Haakt ze af, dan krijgt de eigenaar "NIET AFGEMAAKT: naam — nummer". Maar dat telt niet in Ads, en het klik-id gaat niet mee. | **Ja, dit lek is GEMETEN (A2).** |

### Bezoeker 3: een prijszoeker, zocht "student aan huis kosten"

Hij komt waarschijnlijk op `/student-aan-huis`. De zoekterm is niet aan één pagina gekoppeld.

| Moment | Wat hij ziet | Afhaakpunt? |
|---|---|---|
| 0-5 s | Geen bedrag. Het eerste "€14,50" staat op 4.027 px, op het zevende scherm. | **Ja (A3).** |
| Sinds 6 dec | De advertenties noemen geen prijs meer (besluit van de eigenaar). Vóór 6 dec zag deze zoeker de prijs al in de advertentie. Nu ziet hij hem nergens tot het zevende scherm. Dit is een **nieuw** risico vanaf 6 dec. | **Ja (A3), wordt groter.** |
| Historisch | De zoekterm had 96 klikken en 10 conversies (10%). Dat is gemeten toen de advertentie de prijs wél noemde. | |

---

## 3. Waarom de conversieratio halveerde

### 3.1 Wat stond er écht op de landingspagina's? (GEOBSERVEERD in git)

| Onderdeel | 1 sep – 15 sep | 16 sep – 23 okt | 24 okt – 11 nov | 12 nov 03:21 – 13:19 | 12 nov – 15 nov | 16 nov – nu |
|---|---|---|---|---|---|---|
| Prijs in de hero van de Ads-pagina's | ja | **nee** (`trustLine=""`, commit 2e2e187) | **nee** | ja (10 uur) | nee | nee |
| Terugbelformulier | ja (ad4d95d) | ja | **nee** (c712525) | ja (4eb43b6) | ja | nee (d7e3d80) |
| E-mail verplicht | ja (sinds april, add87cb) | ja | ja | ja | ja | ja (stap 1) |
| Afspraakformulier | 1 scherm, 7 verplichte velden | idem | idem | idem | idem, tot 15 nov 22:12 | **2 stappen** (7f9e307): 3 + 3 verplicht, omschrijving vrijwillig |
| `ads_data_redaction` | niet gezet (= uit) | uit | uit | **aan** | aan | aan tot 24 nov, daarna uit |
| Reviews | verzonnen testimonials | idem | idem | idem | idem | echte Trustpilot-reviews met bronregel (975974b, 37a81b8) |
| Belknop in de mobiele hero | groen | groen | groen | groen | groen | blauw (a73aac1) |

Commit `32d4c7f` ("Prijs uit de hero") veranderde alleen de standaardregel. Alle Ads-landingspagina's gaven al sinds 16 september `trustLine=""` mee. Commit `4eb43b6` haalde dat 's nachts weg; tien uur later ging de prijs er weer uit.

De garantie stond vóór 12 nov alleen op `/over-ons` en een paar andere pagina's, niet op de landingspagina's.

### 3.2 Conversies per apparaat en per soort (GEMETEN, Ads)

| | A: 5 okt – 8 nov (5 wk) | B: 16 nov – 5 dec (3 wk) | Toets |
|---|---|---|---|
| Klikken | 776 | 479 | |
| Conversies (CVR) | 65 (8,4%) | 20 (4,2%) | |
| **Computer: formulieren** | 17 op 173 klikken (9,8%) | **1 op 112 (0,9%)** | verwacht 11, gezien 1: p ≈ 0,0002 |
| **Telefoon: beltikken** | 37 op 534 (6,9%) | **9,9 op 316 (3,1%)** | verwacht 22, gezien 10: p ≈ 0,01 |
| Telefoon: formulieren | 8 op 534 (1,5%) | 8 op 316 (2,5%) | geen daling |
| Tablet, alles | 3 op 69 | 1 op 51 | te klein |

**Controle zonder terugbelformulier en zonder prijs in de hero** (24 okt – 11 nov):
- 458 klikken, 42 conversies: **9,2%**;
- 17 formulieren en 25 beltikken.

Beltikken op de telefoon per week sinds september:

| Weken | Beltikken per week |
|---|---|
| sep | 6 · 10 · 5 · 14 · 18 |
| okt | 2 · 6 · 7 · 10 |
| 2 nov | 12 |
| 9 nov | 2 |
| 16 nov | 3 |
| 23 nov | 3 |
| 30 nov | 4 |

Op 9, 10 en 11 november, vóór elke wijziging, waren er 0 beltikken en 4 conversies op 90 klikken.

### 3.3 Wat verklaart wat

**1. Formulieren vanaf de computer: het formulier in twee stappen is de hoofdverdachte (AFGELEID, sterk).**
- Het is de enige echte wijziging in het formulierpad die samenvalt met de val: 15 nov, en de eerste week daarna had 1 formulier.
- Op de telefoon zakten de formulieren niet. Het verschil zit dus niet in "meer velden". Het nieuwe formulier heeft juist minder verplichte velden: 6 tegen 7, en de omschrijving is vrijwillig.

Twee mogelijke oorzaken:
- **Een telling.** Wie na stap 1 stopt, belandt als "NIET AFGEMAAKT" in de mailbox (`app/api/afspraak/onvoltooid/route.ts:102`). Dat telt niet als Ads-conversie (`AfspraakForm.tsx:382-387`). Het klik-id gaat ook niet mee, dus later koppelen kan ook niet.
- **Echt afhaken.** De dochter vult eerst haar eigen gegevens in en struikelt bij "waar komen we langs?". Of ze denkt na "Volgende" dat het al verstuurd is.

De mailbox van de eigenaar laat het verschil in één middag zien. Zie stap 0.

**2. Beltikken op de telefoon: geen formulierzaak (GEMETEN + AFGELEID).**
- Ze dalen al sinds eind september.
- Van 12 tot 24 nov stond `ads_data_redaction` aan. Daardoor telden tikken van bezoekers zonder toestemming niet (zie `bd1526e`). Dat verklaart die twaalf dagen.
- Na 24 nov is de meting gelijk aan die vóór 12 nov. Toch blijven het er 3-4 per week, tegen 7-9 eerder.

Wat in dezelfde periode het belpad of het verkeer raakte:
- 16 nov: de mobiele belknop werd blauw in plaats van groen (a73aac1), en de verzonnen reviews maakten plaats voor echte (975974b). Geen van beide is een terugdraaiing waard: verzonnen reviews mogen niet terug.
- **Aan de Ads-kant veranderde in november veel:**
  - Manual CPC en hogere boden (1-9 nov);
  - TV gepauzeerd (21 nov);
  - boden omhoog en alles op exact (24-27 nov);
  - een nieuw advertentieschema (5 dec).

  Volgens het Ads-rapport bleven de klikprijs en de CTR gelijk. Maar welke zoekers er kwamen, kan wel veranderd zijn. Dit is voor de ads-specialist: vergelijk de zoektermen van september met die van eind november, per apparaat.
- **De echte gesprekken kent niemand.** Een tik is geen gesprek (`kennis/meting.md`). Of de eigenaar opneemt als hij bij een klant zit, is onbekend.

**3. Andere wijzigingen in de periode die het pad raken (GEOBSERVEERD):**

| Datum | Commit | Wat |
|---|---|---|
| 16 nov | d7e3d80 | FAQ naar het eind van elke landingspagina |
| 17 nov | 2a2bddc | Markeerbalk in de H1 van amber naar blauw (alleen uiterlijk) |
| 22 nov | 998fcac | Zoekwoorden in de H1 van dienstpagina's; geen Ads-landingspagina's |
| 26 nov, 4-5 dec | 0457a76, 6b6196d, 108ce36 | Dienstenkaarten, twee ontwerprondes, en de hero opgeschoond. Op 5 dec gingen de Trustpilot-sterren uit de hero (besluit eigenaar). Op 4 dec werd de cookiemelding neutraal (Weigeren even zwaar als Accepteren). Daardoor geven minder bezoekers toestemming. Dat raakt alleen 4-5 dec. |
| 4 dec | 6b6196d | `ClickIdKeeper`: vanaf nu telt een formulier ook bij wie geen toestemming gaf. Vóór 4 dec telde een formulier alleen mee als de bezoeker op Accepteren tikte. Dat gold ook vóór 12 nov. |

**Wat ik niet kan verklaren:** waarom alleen de computer zo hard valt. Daarvoor zijn de GA4-stappen nodig: `afspraak_stap1` tegenover `lead_form`, per apparaat. Die gebeurtenissen bestaan al (`AfspraakForm.tsx:386` en `:482`). De data-analist kan ze uit GA4 halen.

### 3.4 Wat het kost (AFGELEID)

Uitgangspunten:
- ongeveer 160 klikken per week: 37 computer, 105 telefoon;
- een marge van €52-55 per klus;
- een onbekend deel van de aanvragen wordt een klus. Ik reken met 50-70%.

| Lek | Per week minder | Marge per week |
|---|---|---|
| Formulieren van de computer | ±3,3 aanvragen | €85-130 |
| Beltikken van de telefoon | ±4 tikken (niet elke tik is een gesprek) | €100-150, als de tikken echte gesprekken waren |
| **Samen** | | **ongeveer €200-280 per week, ruim €1.000 per maand** |

Een deel daarvan zit misschien al als "NIET AFGEMAAKT" in de mailbox.

---

## 4. Alle afhaakpunten

| # | Afhaakpunt | Bewijs | Verkeer dat het raakt | Wat het waarschijnlijk kost | Voorstel | Meten |
|---|---|---|---|---|---|---|
| A1 | Oproepen die niet worden opgenomen | Eenmanszaak met 4-7 klussen per dag. Het dagdeel 13-17 uur converteert het slechtst (`meting.md`). Er is geen logboek. (AFGELEID) | Alle bellers: 60-70% van de conversies | Onbekend; kan groter zijn dan alles hieronder | Eigenaar: een week lang de gemiste oproepen tellen in zijn telefoon. Daarna een besluit over voicemail met belofte ("ik bel binnen het uur terug") of over doorschakelen. | Telefoonlog, per week |
| A2 | Formulier in twee stappen; stap 1 zonder adres telt niet en draagt geen klik-id mee | De code (zie 3.3); computerformulieren 9,8% → 0,9% (GEMETEN) | Computerbezoekers: ±23% van de klikken | ±3 aanvragen per week | Eerst stap 0. Dan terug naar het formulier van 11 nov (één scherm). | Computerformulieren per 4 weken; GA4 stap1 → lead_form |
| A3 | Prijs en reviews pas op het 5e tot 7e scherm | De tabel in hoofdstuk 2 (GEMETEN) | Alle bezoekers. Prijszoekers het meest, en vanaf 6 dec harder, nu de advertenties geen prijs meer noemen | Niet los te meten. Prijsvragen zijn een van de beste zoektermen. | Test 1: één prijsregel onder de knoppen | CVR van `/student-aan-huis*`, 4 weken voor en na |
| A4 | Studentpagina's noemen in de hero niet hoe snel iemand komt | `CityPageTemplate.tsx:98-101`, `app/student-aan-huis/page.tsx:174-177` (GEOBSERVEERD) | Studentpagina's: 48% van de klikken, 61% van de conversies | Klein; geen terugdraaiing, want het ontbrak ook in de basisperiode | Samen met test 1 in de hero-regel: "Meestal binnen 24 uur · €14,50 per kwartier" | idem |
| A5 | De cookiemelding ligt op `/afspraak-maken` over het veld Telefoonnummer (telefoon) en over het e-mailveld (computer). Op stadspagina's met een kop van 3 regels dekt hij de knop "Afspraak maken" af. | Meting: banner 550-640 tegen telefoonveld 545-608; afspraakknop Capelle 542-605 (GEMETEN) | Iedereen die de melding nog niet heeft weggetikt | Klein | Een fout die bezoekers tegenhoudt, dus mag tijdens de bevriezing. Op `/afspraak-maken` de melding bovenaan zetten, of de inhoud er niet onder laten vallen. | Geen meting nodig; controleren op 360×640 |
| A6 | "U krijgt vooraf de naam van de student" en "Onze HBO-student komt", terwijl de eigenaar alles zelf doet | `app/student-aan-huis/page.tsx:228`, `app/afspraak-maken/page.tsx:29`, `kennis/bedrijf.md` (GEOBSERVEERD) | Iedereen die het leest; de reviews noemen "Adam" | Vertrouwen bij het eerste bezoek. Ook een eerlijkheidsrisico. | Open besluit 4: de eigenaar met naam en foto. Dat is ook test 2. | CVR per 4 weken |
| A7 | E-mail verplicht | Sinds april, dus géén oorzaak van de daling (GEOBSERVEERD) | Senioren zonder e-mail; alleen in het formulier | Klein; mobiele formulieren daalden niet | Test 4, niet bundelen met de terugdraaiing | Formulieren per 4 weken |
| A8 | Geen veld "voor wie is de hulp?" | `AfspraakForm.tsx:612-690` (GEOBSERVEERD) | Kinderen die voor een ouder zoeken, vooral op de computer | Onbekend | Na de terugdraaiing: één keuzeveld "voor mijzelf / voor iemand anders" | Formulieren van de computer |
| A9 | "Afzeggen is gratis tot 24 uur van tevoren" staat bovenaan het formulier | `app/afspraak-maken/page.tsx:13`, open besluit 10 | Iedereen op het formulier | Klein: het roept een boete op, op het moment van beslissen | Pas na besluit 10 | |
| A10 | De knop "Volgende" staat onder de vouw (telefoon 1.013 px, computer 924-985 bij een vouw van 768) | GEMETEN | Iedereen op het formulier | Klein; normaal voor een formulier | Geen actie nu | |

Uit de audit van 4 december herhaal ik niets wat al is opgelost (H-01, I-02, D-08 en de rest).

---

## 5. Blauwdruk: de Google Ads-landingspagina voor dit bedrijf

### 5.1 Uitgangspunten, met onderbouwing

| Keuze | Onderbouwing |
|---|---|
| De telefoon eerst; bellen is de hoofdroute | 85-90% van de conversies komt van mobiel en het primaire doel is een telefoontje (`kennis/doelgroep.md`, `meting.md`). GEMETEN: mobiel 534 van de 776 klikken. |
| De kop herhaalt de zoekterm, met de stad | Studentpagina's met een stad: 10,4-11,1% CVR, de beste van alle pagina's (`meting.md`, Ads-rapport). Google noemt relevantie voor de zoekopdracht als eerste onderdeel van de landingspagina-ervaring: https://support.google.com/google-ads/answer/2404197 (AFGELEID) |
| Prijs, snelheid en bewijs boven de vouw, in één regel | Senioren willen een duidelijke prijs en geruststelling (`doelgroep.md`). Prijsvragen converteren goed (96 klikken, 10 conversies). Sinds 6 dec staat de prijs niet meer in de advertentie, dus moet de pagina dat doen (besluit 6 dec, advies van het team). |
| Een gezicht en een naam | Ouderen beoordelen betrouwbaarheid sterker aan wie ze binnenlaten (NN/g, onderzoek naar oudere gebruikers: https://www.nngroup.com/articles/usability-for-senior-citizens/, AFGELEID). De reviews noemen "Adam". |
| Korte pagina, vaste volgorde, geen herhaling | De huidige pagina is 18-21 schermen. Een Ads-bezoeker beslist in de eerste 2-3 schermen. Wat er na het 7e scherm staat, ziet bijna niemand meer (AFGELEID). |
| Weinig velden, één scherm | Elk extra veld kost invullers (Baymard over formulieren: https://baymard.com/blog/checkout-flow-average-form-fields, AFGELEID). Eigen data: het formulier op één scherm haalde 9,8% op de computer, het formulier in twee stappen 0,9% (GEMETEN). |

### 5.2 Volgorde van blokken

1. **Hero (eerste scherm op 360×640).**
   - Wat er moet staan:
     - de bovenregel: "In [stad] en omgeving";
     - de H1: de zoekterm plus de stad, hooguit 2 regels;
     - één zin: wie er komt en wat die doet, in B1;
     - **de prijs- en snelheidsregel**: "Meestal binnen 24 uur · €14,50 per kwartier, €12,50 voorrijden, incl. btw";
     - de knoppen: [Bel 085-8002006] en daaronder [Afspraak maken];
     - één bewijsregel: "4,8 op Trustpilot · betalen na afloop".
   - Nodig: een besluit, want de Trustpilot-link onder de knoppen is weggehaald (besluit). Daarom is dit een test.
   - De belknop moet boven y = 550 eindigen, zodat de cookiemelding hem nooit raakt. Ook bij de langste stadsnaam.
2. **Wie komt er:** foto, voornaam en één zin. Volgt op open besluit 4.
3. **Drie echte reviews**, kort, met een link naar het profiel.
4. **Wat het kost:** het tarief, wat er niet bij komt (geen abonnement, geen avondtoeslag), betalen achteraf en `NO_FIX_PROMISE`.
5. **Waar we mee helpen:** 6 tegels, zonder lange tekst.
6. **Hoe het werkt:** 3 stappen: bellen of aanvragen → wij bellen terug en plannen → bezoek en achteraf betalen.
7. **Kort formulier op de pagina zelf:** naam en telefoonnummer, met de knop "Bel mij terug". Dit is een test, geen terugdraaiing (zie hoofdstuk 3).
8. **Over de stad:** het lokale stuk, voor SEO.
9. **FAQ:** hooguit 5 vragen.
10. **Afsluiting:** bellen of afspraak maken.

**Contactroutes, op volgorde:** bellen, terugbellen (kort formulier), afspraakformulier, WhatsApp in de belbalk. De belbalk blijft zoals hij is.

### 5.3 Het formulier

- **Eén scherm.** Dat is de stand van 11 november. Het enige formulier met een gemeten basis van 9,8% op de computer.
- **Daarna te testen:**
  - e-mail vrijwillig (test 4);
  - een keuzeveld "voor mijzelf / voor iemand anders" (A8);
  - het adres pas aan de telefoon vragen. Dat laatste kan alleen als de eigenaar dat wil, want hij heeft het adres nodig om te plannen.
- **Na het versturen:** "We bellen u binnen een uur terug" en het nummer om zelf te bellen. Een terugbelnummer is open besluit 9.
- **Meting:**
  - geef het klik-id óók mee bij een aanvraag die niet is afgemaakt;
  - zet `afspraak_stap1` in GA4 als funnelstap.

  Dan is een afhaker geen gat meer in de cijfers.

### 5.4 Blauwdruk naast de huidige pagina (`/student-aan-huis-den-haag`)

| Onderdeel | Blauwdruk | Nu | Verschil |
|---|---|---|---|
| H1 en zoekterm | Zoekterm + stad | Zoekterm + stad | Gelijk, goed |
| Belknop boven de vouw, ook met cookiemelding | Ja | Ja (352-412) | Gelijk; bij een kop van 3 regels valt de afspraakknop onder de melding |
| Prijs boven de vouw | Ja, één regel | Nee, pas op 4.093 px | **Ontbreekt** |
| Snelheid boven de vouw | Ja | Niet op studentpagina's; wel op computerhulppagina's | **Ontbreekt** op studentpagina's |
| Bewijs boven de vouw | Score + "betalen achteraf" | Alleen de pillen (HBO-studenten, betalen achteraf, 7 dagen) | Score ontbreekt (besluit 5 dec) |
| Wie komt er | Blok 2, met gezicht en naam | Blok 6 (5.900 px), "een student", zonder naam | **Te laag en niet waar** (open besluit 4) |
| Reviews | Blok 3 | Blok 4 (3.045 px) | Eén blok te laag |
| Prijsblok | Blok 4 | Blok 5 (4.008 px) | Eén blok te laag |
| Diensten + comfortblok | Kort, blok 5 | Blok 2 en 3, samen ±2.100 px | Te lang, te vroeg |
| Terugbellen op de pagina | Kort formulier (test) | Nee | Test, niet terugzetten op grond van de daling |
| Formulier | Eén scherm | Twee stappen | **Terugdraaien** |
| Lengte | ±8-10 schermen | 20 schermen | Korter |

---

## 6. Testplan

### 6.1 Terugdraaiing of test?

| Voorstel | Soort | Waarom |
|---|---|---|
| Afspraakformulier terug naar de stand van 11 nov (één scherm) | **Bewezen terugdraaiing** | Gemeten basis: computerformulieren 9,8% → 0,9% na de wijziging |
| Prijsregel boven de vouw | **Test** | Stond sinds 16 sep niet op de Ads-pagina's, ook niet in de basisperiode met 8,4-9,2% |
| Terugbelformulier | **Test** | 24 okt – 11 nov zonder terugbelformulier: 9,2% |
| E-mail vrijwillig | **Test** | Was altijd verplicht; mobiele formulieren daalden niet |
| Eigenaar met naam en foto | **Test** | Nieuw |
| Reviews en prijs hoger op de pagina | **Test** | Nieuw |
| Cookiemelding niet over het telefoonveld | **Fout herstellen** | Mag ook tijdens de bevriezing |

### 6.2 Wat je kunt meten bij dit verkeer (AFGELEID, rekensom)

- Ads levert nu ongeveer 160 klikken en 7-13 conversies per week. Dat is minder dan de ±25 aanvragen uit alle kanalen samen.
- Een A/B-test met 50/50 verdeling die een verdubbeling (4,2% → 8,4%) wil zien met 80% zekerheid, heeft ±520 klikken per variant nodig. Dat is **ruim 6 weken**.
- Een verschil van 20-30% is met dit verkeer niet aan te tonen.
- Daarom: **vóór-na in blokken van 4 weken**, zonder de eerste 3 dagen, volgens `meting.md`.
  - Na 4 weken (±640 klikken) is een terugkeer naar 8% duidelijk te zien: 54 tegen 27 verwacht.
  - Een verbetering van 10% is dat niet.
- **Kijk per meetmaat, niet alleen naar het totaal:**
  - het formulier → formulieren vanaf de computer;
  - de hero → beltikken op de telefoon.

  Dan valt een wijziging aan de Ads-kant minder snel samen met een wijziging aan de pagina.
- **Leg Ads stil, waar dat kan.** In de week van 5-6 dec veranderden het schema, de uitsluitingen en de advertenties. Laat die 4 weken lopen voordat de pagina verandert. Of verander de pagina pas als het schema 2 weken stabiel is.

### 6.3 Volgorde

| Stap | Wat | Wie | Wanneer | Meetmaat en oordeel |
|---|---|---|---|---|
| 0 | Tellen, zonder iets te veranderen: (a) per week sinds september het aantal mails "Nieuwe hulpvraag", "NIET AFGEMAAKT" en "AFGEROND"; (b) één week lang de gemiste oproepen; (c) GA4: `afspraak_stap1` tegenover `lead_form` per apparaat, sinds 16 nov | Eigenaar (a, b), data-analist (c) | Deze week | Ziet de eigenaar sinds 16 nov veel "NIET AFGEMAAKT", dan is A2 vooral een telling, en blijft dat een warme lead. Is het verschil in GA4 groot op de computer, dan is A2 echt afhaken. |
| 1 | Cookiemelding niet over het telefoonveld (A5) | Ontwikkelaar | Meteen | Controle op 360×640 |
| 2 | Formulier terug naar één scherm (stand f9ee821, met de huidige foutafhandeling); klik-id ook meegeven bij afhaken | Ontwikkelaar, na akkoord | Direct na stap 0 | Computerformulieren en totale CVR, 4 weken. Oordeel rond 4 weken na livegang. |
| 3 | Test 1: prijs- en snelheidsregel in de hero | Na akkoord | Na het oordeel over stap 2 | Beltikken op de telefoon en CVR van de studentpagina's, 4 weken |
| 4 | Test 2: de eigenaar met naam en foto, reviews een blok hoger | Na besluit 4 | Daarna | CVR, 4 weken |
| 5 | Test 3: kort terugbelformulier op de pagina | Na akkoord | Daarna | Formulieren plus beltikken samen (pas op voor verschuiving), 4 weken |
| 6 | Test 4: e-mail vrijwillig, en het veld "voor wie" | Na akkoord | Daarna | Formulieren, 4 weken |

**Waarom deze volgorde:**
- Stap 0 kost niets en kan het hele beeld veranderen.
- Stap 2 is het enige punt met een gemeten basis.
- Test 1 wordt dringender, nu de advertenties geen prijs meer noemen.
- Wat het minste bewijs heeft, komt laatst.

---

## 7. Wat ik niet heb kunnen meten

- Echte gesprekken en hoeveel oproepen er gemist worden.
- Aanvragen in de mailbox, en welke een klus werden.
- De GA4-funnel per stap. Die bestaat wel, maar is niet opgevraagd.
- Het formulier na stap 1 op de live site: niet verstuurd, volgens de harde grens.
- Safari en iOS. Gemeten is in Chromium, met een gesimuleerde schermmaat.
- Welke zoektermen er per apparaat binnenkwamen voor en na half november (voor de ads-specialist).
