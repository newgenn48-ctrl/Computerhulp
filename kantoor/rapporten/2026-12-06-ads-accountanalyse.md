# Ads-accountanalyse, 6 december 2026

Door: ads-specialist. Alleen gelezen. In Google Ads is niets veranderd.
Bron: Windsor `google_ads`, account 534-269-8180 (alleen CHZH, niet Uw TV Monteur).
Periode: alles wat de data toelaat. Zoekwoorddata begint op **2 juli 2025** en loopt tot 5 dec 2026. Advertenties: 1 sep t/m 6 dec 2026.
De browser is niet gebruikt. Windsor gaf deze keer de keuring per kop en per beschrijving, dus dat was niet nodig.

**Opdracht van de eigenaar (6 dec):** "analyseer alles, en zet al de ads aan en de zoekwoorden die ooit conversies hebben gemaakt. en los de afgekeurde ads op."

---

## In het kort

1. **"Alle zoekwoorden die ooit converteerden aanzetten" levert bijna niets op.** Van de 203 zoekwoorden met ooit een conversie:
   - 36 staan al aan;
   - 79 zijn dubbel met een zoekwoord dat al aan staat;
   - 43 zijn reparatie;
   - 21 zijn tv;
   - 8 zijn senioren;
   - 2 vallen om een andere reden af;
   - er blijven maar **14** over (9 unieke teksten, plus 2 "grijze").

   Wat overblijft, haalde over 17 maanden ±9 conversies. Zonder "studenten aan huis" gaat het om **0 tot 1 aanvraag per maand**. (GEMETEN)
2. **De echte winst zit in de TV-groep, en die vraagt een besluit.** Van 1 sep tot 21 nov haalde de groep 18 conversies voor €247 (CPA €13,7). Per maand is dat ±7 conversies voor ±€100. De eigenaar zei op 6 dec "tv werk doe ik", maar open besluit 6 zegt: alleen weer aan als hij het zelf vraagt. **Lijst B.** (GEMETEN)
3. **"Alle ads aan" kan niet.** Google staat maximaal 3 actieve advertenties per groep toe. Er staan 40 advertenties op pauze. Er kunnen er **5** zo aan, in groepen met ruimte. Bij nog **5** kan het door een afgekeurde advertentie te ruilen voor een gepauzeerde goedgekeurde. De rest kan niet, of heeft geen zin. (GEOBSERVEERD)
4. **Afgekeurd:** 20 actieve advertenties (19 in actieve groepen), allemaal "Third-party consumer technical support", type PROHIBITED, dus overal. **Geen enkele groep valt stil.** Elke groep heeft nog minstens één advertentie die mag draaien. Bij 19 van de 20 ligt het niet aan de tekst. Ze hebben 12 tot 15 goedgekeurde koppen en 2 tot 4 goedgekeurde beschrijvingen, en worden toch op advertentieniveau afgekeurd. **Herschrijven lost dit niet op.** (GEMETEN)
5. **Groter probleem in de tekst: "HBO-student".** Het staat in 251 van de 252 actieve advertenties. Volgens het besluitenlog van 6 dec is de eigenaar géén hbo-student en doet hij alles zelf. Dat is een onware bewering in vrijwel elke advertentie. Dit vraagt een besluit (B4). (GEOBSERVEERD)
6. **De uitsluitingen van 5 dec staan er nog: alle 15.** Op 6 dec kwam er geen enkele reparatiezoekterm binnen (0 van 83 vertoningen). In de week ervoor was het 26% van de vertoningen. Eén dag zegt nog weinig. (GEMETEN)
7. **Budget is geen rem.** In 28 van de 28 dagen ging 0% verloren op budget. Er gaat gemiddeld €28 per dag uit van de €60. Op rang gaat 14-49% verloren. TV en extra zoekwoorden passen dus ruim in het budget. (GEMETEN)

---

## 1. Zoekwoorden met ooit ≥1 conversie

**Methode:** zoekwoordrapport over alle campagnes van CHZH, met `keyword_criterion_id`, `negative`, het match type en de status van zoekwoord, groep en campagne. De huidige status komt uit de inventaris met `include_inactive`. Er staan 813 zoekwoordregels in de actieve campagne, waarvan 645 nu echt actief zijn. Daarnaast zijn er 7 oude campagnes, allemaal gepauzeerd.

**Status in de tabellen:** C/G/Z = campagne/groep/zoekwoord. E = aan, P = pauze, R = verwijderd.

### Totaal per klasse (unieke teksten; exemplaren over alle campagnes)

| Klasse | Unieke teksten | Exemplaren | Klikken | Kosten | Conv. |
|---|---|---|---|---|---|
| (a) al actief | 36 | 36 | 1.183 | €1.347 | 116,3 |
| (b) gepauzeerd, past binnen de regels | 9 | 9 | 272 | €210 | 27,0 |
| (b) grijs: "laten maken" (reparatie-intentie?) | 2 | 5 | 72 | €68 | 11,0 |
| (c) dubbel met een actief zoekwoord | 45 | 79 | 3.717 | €2.696 | 261,0 |
| (c) reparatie (ook tv-reparatie) | 36 | 43 | 1.848 | €1.355 | 110,7 |
| tv-installatie (aparte lijst) | 16 | 21 | 506 | €464 | 53,0 |
| (c) senioren | 7 | 8 | 434 | €308 | 16,0 |
| (c) overig | 2 | 2 | 48 | €33 | 2,0 |

**Let op bij "ooit":** de meeste niet-actieve conversies komen uit Campaign #1, Computerhulp en bellen. Die liepen tot sep 2026 met andere boden, andere advertenties en vóór de daling van de conversieratio in november. Wat daar converteerde, converteert nu niet vanzelf weer zo. (AFGELEID)

### (a) Al actief: 36 zoekwoorden, niets te doen
Ze staan allemaal in CHZH Zoeken 2026, exact match. De top:

| Zoekwoord | Klikken | Conv. | CPA | Laatste conv. |
|---|---|---|---|---|
| student aan huis | 384 | 33,0 | €12,2 | 30-11 |
| student aan huis den haag | 98 | 9,8 | €15,2 | 21-11 |
| computerhulp den haag | 49 | 7,7 | €10,1 | 05-12 |
| student aan huis rotterdam | 40 | 6,5 | €7,5 | 28-11 |
| hulp bij computerproblemen door studenten | 30 | 5,0 | €6,8 | 29-10 |
| student aan huis leiden / studentaanhuis / computer student aan huis | 47 / 28 / 24 | 4 / 4 / 4 | €13 / €8 / €6 | 01-12 / 26-11 / 21-10 |
| computerhulp aan huis | 72 | 3,3 | €21,2 | 03-11 |

Ook actief zijn de drie senioren-zoekwoorden met conversies, in de groep **Senioren**. Die staat sinds 16 nov weer aan. Sinds 1 sep kostte die groep €109 voor 3 conversies, een CPA van €36. Dat wijkt niet significant af van het gemiddelde: 3 conversies op 105 klikken, p ≈ 0,13. Daarom geen advies om te pauzeren. (GEMETEN)

### (b) Gepauzeerd, past binnen de regels
Geen van deze zoekwoorden bestaat in de actieve campagne. Alleen een oude campagne aanzetten zou ze terugbrengen, en dat raad ik af (zie C7). **Ze moeten dus als nieuw exact-zoekwoord in de actieve campagne komen.** Verplaatsen kan niet.

| Zoekwoord | Waar het stond (campagne/groep, status, criterion) | Klikken | Kosten | Conv. | CPA | Laatste conv. | Voorstel |
|---|---|---|---|---|---|---|---|
| studenten aan huis | Campaign #1 / New [PEE], 57003713628 | 108 | €78,68 | 18,0 | €4,4 | 06-05-2026 | nieuw in Student aan huis. Kanttekening: valt waarschijnlijk al onder "student aan huis" exact (meervoud = close variant) |
| hulp bij laptop problemen | Campaign #1 / Ad group 1 [PEP], 368728962618 | 30 | €19,69 | 3,0 | €6,6 | 04-01-2026 | nieuw in Computerhulp aan huis |
| pc hulp den haag | Campaign #1 / New [PEP], 412302753518 | 30 | €17,92 | 1,0 | €17,9 | 04-01-2026 | nieuw in Computerhulp Den Haag |
| student computer hulp | Campaign #1 / Ad group 1 [PEP], 736374356311 | 3 | €2,26 | 1,0 | €2,3 | 17-02-2026 | nieuw in Student aan huis |
| student computerhulp | Campaign #1 / New [PEE], 308934591302 | 7 | €4,38 | 0,67 | €6,5 | 10-12-2025 | nieuw in Student aan huis |
| hulp bij installeren laptop | bellen / Ad group 1 [PEE], 429208222999 | 8 | €5,93 | 1,0 | €5,9 | 06-07-2026 | nieuw in Computerhulp aan huis |
| computerproblemen | Campaign #1 / Ad group 1 [PEP], 279215791 | 3 | €1,83 | 1,0 | €1,8 | 24-07-2025 | nieuw in Computerhulp aan huis |
| computer problemen | Campaign #1 / Ad group 1 [PEP], 344198636341 | 67 | €63,61 | 1,0 | **€63,6** | 11-01-2026 | **niet** (C) |
| computer service aan huis | Computerhulp / Ad group 1 [PEE], 306362347169 | 16 | €15,28 | 0,33 | **€46** | 07-07-2026 | **niet** (C) |

**Grijs, de eigenaar beslist (B2):**

| Zoekwoord | Waar | Klikken | Kosten | Conv. | CPA | Laatste |
|---|---|---|---|---|---|---|
| computer laten maken | 4×, o.a. CHZH / Laptop en pc reparatie aan huis [EPP], 306362346649 (groep 202596887009) | 58 | €53,01 | 8,0 | €6,6 | 25-09-2026 |
| pc laten maken | Campaign #1 / Ad group 1 [PEP], 306362350729 | 14 | €14,67 | 3,0 | €4,9 | 02-07-2025 |

"Laten maken" betekent meestal "laten repareren", maar kan ook softwarehulp zijn. Het staat nu alleen in de gepauzeerde reparatiegroep. **De groep aanzetten is géén oplossing.** Daarin staan 24 reparatiezoekwoorden en een afgekeurde advertentie (828783327350), en de groep linkt naar `/diensten/computer-laptop-hulp`. Als de eigenaar ja zegt: zet het als nieuw exact-zoekwoord in Computerhulp aan huis.

### (c) Gepauzeerd, botst met een besluit

**Reparatie: 36 teksten, 43 exemplaren, 110,7 conversies.** Voorbeelden:
- computer reparatie den haag (13,2 conv., €8,5)
- laptop reparatie rotterdam (9)
- pc laten repareren (8,5)
- laptop reparatie (7)
- pc repair den haag (6)
- laptop laten herstellen (5,3)
- tv reparatie en tv reparatie aan huis (2+2)

Dit botst met "geen reparaties" (25 nov). **33 van de 36 worden bovendien door onze eigen uitsluitingen van 5 dec geblokkeerd:** reparatie, repareren, repair, computerreparatie. Aanzetten heeft dus geen enkel effect. Drie worden níet geblokkeerd:
- laptop laten herstellen
- laptop herstellen
- computer reparatie amsterdam (buiten het gebied)

Het woord "herstellen" staat niet in de uitsluitingen. Zie punt 4.

**Senioren: 7 teksten.** Er is nog niets actief van: computercursus senioren (2 conv.), computerhulp voor ouderen (1), computerhulp senioren (1, staat gepauzeerd in de actieve groep Senioren, crit 373510410371, en is in andere woordvolgorde dubbel met "senioren computerhulp"). Ze botsen met de CPA van €36-38. De groep zelf draait al.

**Merknamen van concurrenten:** niet gevonden onder de zoekwoorden met conversies. "computerplus leiden" heeft nooit geconverteerd. "studentaanhuis" en "student aan huis" mogen volgens het besluit van de eigenaar.

**Prijswoorden:** "geen prijzen" geldt voor de advertentietekst, niet voor zoekwoorden. Er zit geen botsing in deze lijst.

**Dubbel: 45 teksten, 79 exemplaren.** Deze tekst staat al actief in CHZH Zoeken 2026. Het gaat om twee soorten:
- de oude exemplaren in de gepauzeerde campagnes;
- ±60 gepauzeerde PHRASE-versies in de actieve stadsgroepen. Die zijn sinds 27 nov bewust uit (besluit: alleen exact).

**Overig:** "monteur aan huis" (te algemeen) en "laptop laten refurbishen" (hardware).

### Tv-installatie: aparte lijst (16 teksten, 53 conversies)

| Zoekwoord | Nu in de actieve campagne? | Conv. | CPA | Laatste |
|---|---|---|---|---|
| tv ophangen service | ja, TV-groep, Z=aan (981123415099) | 7 | €6,5 | 23-08 |
| tv installatie service | ja, Z=aan (380146399577) | 6,5 | €15,7 | 09-08 |
| tv installatie aan huis | ja, Z=aan (657989565966) | 6,5 | €6,7 | 01-06 |
| tv monteur | ja, Z=aan (348242101125) | 6 | €7,7 | 04-09 |
| tv installateur | ja, **Z=pauze** (365344581319) | 5 | €9,0 | 21-09 |
| tv installatie | ja, Z=aan (390308057735) | 4 | €4,6 | 17-09 |
| televisie monteur | ja, Z=aan (357728831203) | 4 | €7,4 | 04-11 |
| tv monteur aan huis | ja, Z=aan (307548599909) | 3 | €8,1 | 21-10 |
| hulp bij installeren tv | ja, Z=aan (348843460711) | 2 | €12,8 | 27-05 |
| tv hulp aan huis | ja, **Z=pauze** (1933359925129) | 2 | €6,5 | 29-08 |
| televisie installeren | ja, Z=aan (410359151161) | 2 | €12,4 | 23-09 |
| tv instellen / televisie instellen | ja, Z=aan (410359151641 / 410359151201) | 1 / 1 | | 25-10 / 03-11 |
| tv ophangservice | ja, **Z=pauze** (1256320602472) | 1 | €1,1 | 20-11 |
| tv installeren | alleen als PHRASE, pauze (349565807478) | 1 | €25 | 03-11 |
| installatie samsung tv | nee (alleen in "bellen") | 1 | €1,4 | 24-08 |

De **groep TV installatie (200193799415) staat op pauze**, met daarin 17 zoekwoorden aan. Daarom is het **zoekwoord aanzetten niet genoeg: de groep moet aan.** De groep heeft 2 actieve, goedgekeurde advertenties: 828740530231 en 830224369180. Er staat geen reparatietekst in. De landingspagina is `/diensten/tv-installatie`. De 4 tv-reparatiezoekwoorden in deze groep staan op pauze en blijven dat.
Groepscijfers 1 sep - 21 nov: 232 klikken, €246,95, 18 conversies, CPA €13,7.

---

## 2. Alle advertenties (RSA's) in CHZH Zoeken 2026

**Stand 6 dec.** De 7 oude campagnes staan op pauze. Hun advertenties kunnen nooit vertonen en tellen hier niet mee.

| | Aantal |
|---|---|
| Advertenties totaal | 300 |
| Actief in een actieve groep | 252 |
| waarvan goedgekeurd | 168 |
| waarvan beperkt goedgekeurd (APPROVED_LIMITED) | 64 |
| waarvan afgekeurd | 20 (+1 in de gepauzeerde reparatiegroep) |
| Gepauzeerde advertenties | 40 |
| Sterkte (actief) | 85 Excellent, 81 Good, 84 Average, 2 Poor |

**Prestatie sinds 1 sep, actieve advertenties:**

| Keuring | Vertoningen | Klikken | Conv. | CTR |
|---|---|---|---|---|
| Goedgekeurd | 6.520 | 979 | 79,5 | 15,0% |
| Beperkt | 2.774 | 343 | 18,5 | 12,4% |
| Afgekeurd | 360 | 58 | 5,0 | 16,1% |

**Patroon (bevestigt eerdere metingen):**
- Groepen "Student aan huis \<stad\>": 108 goedgekeurd, 6 beperkt, 0 afgekeurd.
- Groepen "Computerhulp \<stad\>": 50 goedgekeurd, 58 beperkt, 20 afgekeurd.

Elke afkeuring zit in een "Computerhulp \<stad\>"-groep. Tekst en landingspagina lopen hier samen, dus dit is een verband, geen recept. (GEMETEN)

### Nieuwe advertenties van 6 dec (experiment tot 3 jan)

| Ad | Groep | Status | Keuring | Sterkte | Afgekeurde onderdelen |
|---|---|---|---|---|---|
| 833928305417 | Student aan huis (201397177913) | aan | **APPROVED_LIMITED** | Good | 5: koppen "Voor senioren en iedereen", "Pc-problemen? Wij komen langs", "Wifi, e-mail of printer", "Computer, tablet en telefoon", en de beschrijving "Wifi, e-mail, printer, tablet of telefoon: u wijst aan wat niet lukt, wij komen langs." |
| 833794323756 | Computerhulp aan huis (201431957402) | aan | **APPROVED** | Good | 0 |
| 828783339092 | Student aan huis | pauze (6 dec) | Approved | Average | sinds sep 87 klikken, 5,3 conv. |
| 828656517057 | Computerhulp aan huis | pauze (6 dec) | Approved | Average | sinds sep 29 klikken, 0 conv. |

Beide nieuwe advertenties draaien. 833928305417 is "beperkt", niet "afgekeurd". Het terugvalplan ("bij DISAPPROVED: oude weer aan") geldt dus niet. Laat ze staan tot 3 jan.
Opvallend: dezelfde kop "Pc-problemen? Wij komen langs" is goedgekeurd in 833794323756 en afgekeurd in 833928305417. Weer dezelfde willekeur.

### Per groep: wat kan er met "alle ads aan"?

- **71 groepen hebben 2 actieve advertenties en 0 gepauzeerde.** Daar is niets om aan te zetten.
- **38 groepen hebben er al 3.** Daar kan pas iets aan als er eerst iets uit gaat.
- **Groepen met ruimte én een bruikbare gepauzeerde advertentie: 5** (lijst A, A8-A12).
- **Volle groepen met een afgekeurde actieve advertentie én een gepauzeerde goedgekeurde: 5 ruilen** (lijst A, A13-A17).
- **Gepauzeerde advertenties die zelf afgekeurd zijn: 7.** Aanzetten heeft geen zin (C).
- **De experimentgroepen Student aan huis en Computerhulp aan huis:** niets aan doen tot 3 jan. Gepauzeerd in Student aan huis staat 823425962770, historisch de sterkste: 99 klikken en 10,5 conversies sinds sep, sterkte Poor. Die komt in beeld bij de beoordeling op 3 jan.
- **Volle groepen met alleen goedgekeurde of beperkte actieve advertenties.** Daar staan gepauzeerde goede advertenties in, zoals Den Haag 825378771087 (3 conv.), Dordrecht 823502106698 (2), Leiden 823425727858 (2), Lisse, Leidschendam en Senioren. Aanzetten kost een werkende advertentie. Dat raad ik nu niet aan (C).

---

## 3. Afgekeurde advertenties

**Reden:** alle 20 (plus 1 in de gepauzeerde groep) zijn afgekeurd onder `THIRD_PARTY_CONSUMER_TECHNICAL_SUPPORT`, type `PROHIBITED`. Er staat geen landbeperking bij, dus **de afkeuring geldt overal**. Bij 3 staat ook `STALE_DISAPPROVAL`. Er zijn geen vastgezette (pinned) koppen die een positie blokkeren.

**Is het de tekst?** Nee, op één na:
- 7 afgekeurde advertenties hebben **0 afgekeurde onderdelen**. Het hele advertentie-oordeel is "afgekeurd" terwijl elke kop en beschrijving goedgekeurd is: Hillegom 825378605727, Westland 825504795053, Maassluis 825380183937, Krimpenerwaard 829389360664, Hellevoetsluis 829340185809, Gouda 829340223978, Pijnacker-Nootdorp 829334622390 en Papendrecht 824968308466.
- De andere advertenties hebben 1-5 afgekeurde onderdelen, maar nog 12-15 goedgekeurde koppen en 2-4 goedgekeurde beschrijvingen. Een RSA heeft er 3 en 2 nodig.
- Dezelfde zinnen worden elders massaal goedgekeurd:
  - "Computer, printer, internet, e-mail, tablet of telefoon. Wij komen bij u thuis langs." 117× goed, 27× afgekeurd;
  - "Hulp met computer en tablet" 85× goed, 18× afgekeurd;
  - "U betaalt pas achteraf" 145× goed, 6× afgekeurd.
- **Eén uitzondering: Delft 829389393100.** Alle 4 de beschrijvingen zijn afgekeurd, dus 0 goedgekeurde. Die advertentie kan echt niet draaien door haar onderdelen.

**Zit er reparatie, "oplossen aan de telefoon", een prijs of een merknaam in de afgekeurde tekst?** Nee. De afgekeurde onderdelen zijn neutrale zinnen zoals "Uitleg in gewone taal", "Afspraak die u schikt" en "Hulp aan huis in Delft". **Er is dus geen afkeuring die met een betere tekst op te lossen is.** Daarom geef ik geen vervangteksten voor de keuring. Dat zou een gok zijn, geen oplossing.

### Per advertentie

| Groep (id) | Ad | Afgekeurde onderdelen | Sinds sep: klik / conv. | Advies |
|---|---|---|---|---|
| Delft (203631489247) | 829389393100 | 9, waaronder alle 4 beschrijvingen | 1 / 0 | **ruilen** voor 823381676349 (A17) |
| Hellevoetsluis (201432280002) | 829340185809 | 0 | 0 / 0 | **ruilen** voor 823502081225 (A13) |
| Zoetermeer (200797354478) | 829340254266 | 4 | 3 / 1 | **ruilen** voor 823381752624 (A14) |
| Pijnacker-Nootdorp (199601185145) | 829334622390 | 0 | 0 / 0 | **ruilen** voor 824968269067 (A15) |
| Barendrecht (202959174849) | 825420977506 | 1 | 4 / 0 | **ruilen** voor 829463451296 (A16) |
| Zoetermeer | 823409576283 | 2 ("Geen verrassingen achteraf" en 1 beschrijving) | 12 / 1 | laten, of bezwaar (B3) |
| Vlaardingen (200550913415) | 824968355209 | 5 | 8 / 0 | laten / bezwaar |
| Vlaardingen | 829463504561 | 2 | 1 / 0 | laten / bezwaar |
| Hendrik-Ido-Ambacht (205956068371) | 824968046536 | 2 | 1 / 0 | laten / bezwaar |
| Gouda (199601124945) | 825379838334 | 1 | 7 / 2 | laten / bezwaar (proef) |
| Gouda | 829340223978 | 0 | 3 / 0 | laten / bezwaar |
| Hillegom (200860041072) | 825378605727 | 0 | 1 / 0 | laten / bezwaar |
| Barendrecht | 830220779716 | 1 | 4 / 0 | laten / bezwaar |
| Westland (199927376589) | 825504795053 | 0 | 1 / 0 | laten / bezwaar |
| Maassluis (205897119488) | 825380183937 | 0 | 1 / 0 | laten / bezwaar |
| Spijkenisse (198596089125) | 829340236455 | 1 | 5 / 1 | laten / bezwaar (proef) |
| Krimpenerwaard (201267372138) | 829389360664 | 0 | 0 / 0 | laten / bezwaar |
| Pijnacker-Nootdorp | 829463301971 | 1 | 0 / 0 | laten / bezwaar |
| Papendrecht (198596067085) | 824968308466 | 0 | 2 / 0 | laten / bezwaar |
| Alphen a/d Rijn (205406458012) | 829463292677 | 2 | 4 / 0 | laten / bezwaar |
| Laptop en pc reparatie (gepauzeerde groep) | 828783327350 | 0 | 21 / 1 | **laten**: de groep blijft uit |

**Wat "laten" kost:** bijna niets. Afgekeurde advertenties kregen sinds sep nog 360 vertoningen en 5 conversies, want het oordeel wisselt over de tijd. De groepen draaien op de andere advertenties door.

### Bezwaar maken: stappen in de UI (B3)
1. Google Ads, account 534-269-8180 (in Chrome: `authuser=2`), Campagnes → CHZH Zoeken 2026 → Advertenties.
2. Filter op Status = Afgekeurd.
3. Vink de advertenties aan. Begin met 3: Gouda 825379838334, Spijkenisse 829340236455 en Zoetermeer 823409576283.
4. Ga met de muis over "Afgekeurd" in de statuskolom → **"Beroep aantekenen"** (Appeal).
5. Kies **"Beslissing betwisten"** (Dispute decision) → Indienen.
6. Kijk na 2-5 werkdagen in Beleidsbeheer (Tools → Beleidsbeheer → Beroepen) wat de uitslag is. Pas daarna de rest.

**Risico (AFGELEID):** deze categorie is verboden, zonder certificering en zonder uitzondering voor hulp aan huis (https://support.google.com/adspolicy/answer/13527027). Een beroep vraagt Google om juist dit account opnieuw te bekijken. Ik weet niet zeker of herhaald beroep tot strengere maatregelen leidt. Daarom stel ik voor eerst 3 te proberen, en niet in één keer 15. De winst is klein, want de groepen draaien al.

---

## 4. Overig

- **Uitsluitingen van 5 dec:** alle 15 staan er nog op campagneniveau (12 BROAD, 3 PHRASE). (GEMETEN, 6 dec)
- **Reparatiezoektermen:**
  - 28 nov - 4 dec: 308 van 1.183 vertoningen (26%), 33 van 141 klikken, €52,77, 0 conversies.
  - 5 dec (dag van de wijziging): nog 4 klikken.
  - 6 dec: 0 van 83 vertoningen.

  Een eerste goed teken. Oordeel rond 8 dec en op 2 jan.

  **Gat:** "herstellen" staat niet in de uitsluitingen ("laptop laten herstellen" had 5 conversies, maar het is reparatie). Ook "kapot", "defect" en "storing" niet. Dat laatste is bewust voor computer/laptop. Voorstel voor ná 2 jan, om het lopende experiment niet te verstoren: BROAD `herstellen`.
- **Auto-apply "conflicterende uitsluitingen verwijderen":** de eigenaar moet dit nog zelf uitzetten in de UI. Zolang dat aan staat, kunnen de 15 uitsluitingen weer verdwijnen. Dat is mogelijk eerder gebeurd.
- **Budget en rang (8 nov - 5 dec):**
  - 668 klikken, €792, 28 conversies, CPA €28,3;
  - €28 per dag van de €60;
  - verloren op budget: 0% op alle 28 dagen;
  - verloren op rang: 14-49%, gemiddeld ±30%.

  Meer budget heeft dus geen zin.
- **Schema van 5 dec:** na 1-2 dagen niet te beoordelen. Eerste blik rond 12 dec, oordeel op 2 jan.
- **Uw TV Monteur (ander account, 935-570-3911):** als de TV-groep van CHZH weer aan gaat, bieden twee bedrijven van dezelfde eigenaar op dezelfde tv-zoektermen. Google's beleid "Unfair advantage" verbiedt dat meerdere accounts van hetzelfde bedrijf in één veiling meedingen. Of dat hier geldt (twee merken, één eigenaar), heb ik niet nagekeken. (AFGELEID, https://support.google.com/adspolicy/answer/6020954) Ik heb dat account niet bekeken, en de eigenaar moet weten of het nog draait.
- **"Geen prijzen":** geen enkele actieve advertentie noemt een bedrag. Twee bevatten "geen vaste kosten en geen jaarbijdrage". Dat is geen prijs, maar valt wel onder "wat kost". Laten tot de tekstronde na 3 jan.
- **Waarheid in de tekst (zie B4):**
  - "HBO-student" in 251 van de 252 advertenties;
  - "Een student komt bij u thuis" in 147;
  - "de student lost het bij u thuis op" / "lost het op" in 76. "Oplossen" is ook een woord dat de regels in advertenties vermijden.

---

## 5. Wat dit doet met de lopende metingen

| Meting | Loopt tot | Wat aanzetten ermee doet |
|---|---|---|
| RSA's Student aan huis en Computerhulp aan huis | 3 jan | Nieuwe zoekwoorden in die groepen veranderen het verkeer met <3% (±5-10 klikken per maand op ±700 per kwartaal). Ze raken alle advertenties in de groep gelijk, dus de vergelijking tussen de advertenties blijft eerlijk. **Advertenties in deze twee groepen niet aanraken.** |
| Uitsluitingen reparatie | 2 jan | Reparatiezoekwoorden aanzetten zou deze meting direct breken. Dat is ook een reden voor C. |
| Schema per dagdeel | 2 jan | De TV-groep voegt ±23 klikken per week toe aan ±165 (+14%), met een eigen dagpatroon. De CPA per dagdeel is dan alleen eerlijk te vergelijken **zonder de TV-groep**. Dat kan, want Windsor geeft cijfers per groep. |
| V-10 formulier (computer) | livegang + 4 weken | TV-bezoekers vullen ook formulieren in vanaf de computer. **Beoordeel V-10 zonder de TV-groep.** De 10 andere wijzigingen in lijst A zijn te klein om te tellen. |

**Mijn advies over de volgorde. Ik spreek de opdracht hier deels tegen:**
1. **Nu:** lijst A. Dat zijn kleine wijzigingen, ze passen binnen alle besluiten en zijn per groep te scheiden.
2. **Nu, als de eigenaar ja zegt: de TV-groep (B1).** Wachten tot 3 jan kost ±7 conversies. De metingen blijven bruikbaar, als we TV eruit filteren. Beter nu met een filter dan 4 weken niets.
3. **Bezwaar (B3):** eerst 3 advertenties, de rest na de uitslag.
4. **Na 3 jan:** de tekstronde (B4) en de keuze tussen de oude en nieuwe advertenties in de experimentgroepen. Ook de uitsluiting `herstellen`.
5. **Niet:** alles in één keer. "Alle zoekwoorden die ooit converteerden aan" zou ±60 phrase-dubbelingen en 7 oude campagnes terugbrengen. Die bieden tegen de eigen campagne in, gaan in tegen het besluit exact-only en brengen reparatie terug. Bovendien levert het nauwelijks extra aanvragen op (zie 1).

---

## 6. Wijzigingslijst

Campagne overal **24221410009** (CHZH Zoeken 2026). Nieuwe zoekwoorden: EXACT, met het standaardbod van de groep.

### A. Past binnen alle besluiten. Advies: doen

| # | Actie | Groep-id | Criterion / ad-id | Reden | Verwacht effect |
|---|---|---|---|---|---|
| A1 | nieuw zoekwoord `studenten aan huis` | 201397177913 (Student aan huis) | (nieuw) | 18 conv. in Campaign #1 (CPA €4,4). Dekt het meervoud zeker af | ≈0: waarschijnlijk al gedekt als close variant |
| A2 | nieuw zoekwoord `student computer hulp` | 201397177913 | (nieuw) | 1 conv. in Campaign #1 | <0,1 aanvraag per maand |
| A3 | nieuw zoekwoord `student computerhulp` | 201397177913 | (nieuw) | 0,67 conv. | <0,1 per maand |
| A4 | nieuw zoekwoord `hulp bij laptop problemen` | 201431957402 (Computerhulp aan huis) | (nieuw) | 3 conv., CPA €6,6 | ±0,2 per maand |
| A5 | nieuw zoekwoord `hulp bij installeren laptop` | 201431957402 | (nieuw) | 1 conv. in "bellen" | <0,1 per maand |
| A6 | nieuw zoekwoord `computerproblemen` | 201431957402 | (nieuw) | 1 conv. op 3 klikken | <0,1 per maand |
| A7 | nieuw zoekwoord `pc hulp den haag` | 200333372856 (Computerhulp Den Haag) | (nieuw) | 1 conv., CPA €17,9 | ±0,1 per maand |
| A8 | enable_ad | 205406458012 (Alphen) | 825052390694 | groep heeft 2 van 3; advertentie is beperkt goedgekeurd | rotatie, ≈0 aanvragen |
| A9 | enable_ad | 200860041072 (Hillegom) | 824927241051 | 2 van 3; beperkt goedgekeurd | ≈0 |
| A10 | enable_ad | 197663911577 (Rotterdam) | 829465979975 | 2 van 3; beperkt goedgekeurd, Excellent | ≈0 tot klein |
| A11 | enable_ad | 199927376589 (Westland) | 829463679353 | 2 van 3; beperkt goedgekeurd | ≈0 |
| A12 | enable_ad | 203860773521 (Goeree-Overflakkee) | 824926984539 | 2 van 3; goedgekeurd (groep had 0 vertoningen) | 0 |
| A13 | pause_ad + enable_ad | 201432280002 (Hellevoetsluis) | uit 829340185809 (afgekeurd) / aan 823502081225 (goedgekeurd, Good, CTR 25%) | ruil afgekeurd tegen goedgekeurd | klein, betere advertentie in rotatie |
| A14 | pause_ad + enable_ad | 200797354478 (Zoetermeer) | uit 829340254266 / aan 823381752624 | idem | klein |
| A15 | pause_ad + enable_ad | 199601185145 (Pijnacker-Nootdorp) | uit 829334622390 / aan 824968269067 | idem | ≈0 |
| A16 | pause_ad + enable_ad | 202959174849 (Barendrecht) | uit 825420977506 / aan 829463451296 (beperkt, Excellent) | idem | ≈0 |
| A17 | pause_ad + enable_ad | 203631489247 (Delft) | uit 829389393100 (0 goedgekeurde beschrijvingen) / aan 823381676349 (beperkt, 1 conv.) | de enige advertentie die door haar tekst echt niet kan draaien | klein |

**Totaal A:** ±0,5 tot 1 aanvraag per maand, ±€5-15 per maand aan extra kosten. De pauzes in A13-A17 raken alleen advertenties die al afgekeurd zijn. Toch vragen ze akkoord, want de regel is "niet ongevraagd pauzeren".
**Meten:** nieuwe zoekwoorden per stuk over 4 weken. De ruilen alleen op keuring (rond 9 dec).

### B. Botst met een besluit of vraagt een keuze. De eigenaar moet expliciet ja zeggen

| # | Actie | Id's | Reden | Verwacht effect |
|---|---|---|---|---|
| B1a | enable_ad_group **TV installatie** | groep 200193799415 | "tv werk doe ik" (6 dec) tegenover open besluit 6. 17 zoekwoorden staan aan, 2 goedgekeurde advertenties | ±7 conversies per maand voor ±€100 (sep-nov: CPA €13,7). Kanttekening: deels beltikken, en gemeten vóór de daling van november |
| B1b | enable_keyword | groep 200193799415, crit 365344581319 (tv installateur), 1933359925129 (tv hulp aan huis), 1256320602472 (tv ophangservice) | hadden conversies, staan op pauze | +0,5 per maand |
| B1c | nieuw zoekwoord `tv installeren` en `installatie samsung tv` | groep 200193799415 | "tv installeren" bestond alleen als phrase | klein |
| B1d | groepsuitsluitingen in de TV-groep: BROAD `kapot`, `defect`, `storing`, PHRASE `geen beeld` | groep 200193799415 | tv-reparatie houden we buiten. "reparatie" wordt al op campagneniveau uitgesloten | voorkomt verspilling |
| B1e | blijven op pauze | crit 31987221170, 309457876537, 361022468090, 1013219144152 (tv-reparatie) en de groep TV storing 199410805386 | geen reparatie | n.v.t. |
| B2 | nieuw zoekwoord `computer laten maken` (en eventueel `pc laten maken`) | groep 201431957402 | grijs: vaak reparatie-intentie | ±0,5-1 per maand (8 conv. over 15 maanden, CPA €6,6) |
| B3 | **bezwaar** (UI, zie §3) | eerst 825379838334, 829340236455, 823409576283. Daarna eventueel 824968355209, 829463504561, 824968046536, 829340223978, 825378605727, 830220779716, 825504795053, 825380183937, 829389360664, 829463301971, 824968308466, 829463292677 | de eigenaar vroeg "los de afgekeurde ads op". Herschrijven werkt niet. Bezwaar is de enige route, met een klein risico | klein: de groepen draaien al. Hooguit een paar % meer vertoningen in de Computerhulp-stadsgroepen |
| B4 | **tekstronde na 3 jan:** "HBO-student", "een student komt" en "lost het op" vervangen | 251 advertenties | onwaar volgens het besluitenlog van 6 dec. Wacht op besluit 4/13 (wie komt er) | geen direct effect op aanvragen. Wel minder risico op misleidende reclame. Elke wijziging betekent een nieuwe keuring, dus in één bundel |

### C. Advies: niet doen

| # | Wat | Id's | Waarom |
|---|---|---|---|
| C1 | reparatiezoekwoorden aanzetten (36 teksten, 43 exemplaren) | o.a. groep 202596887009 (Laptop en pc reparatie aan huis), crit 3206754036 en 391580955083 in 200333372856, 346651635302 in 198600916246 | besluit 25 nov. 33 van de 36 zijn toch geblokkeerd door de eigen uitsluitingen. Het breekt de meting tot 2 jan |
| C2 | groep Laptop en pc reparatie aan huis aanzetten | 202596887009 | 24 reparatiezoekwoorden, afgekeurde advertentie 828783327350 |
| C3 | extra senioren-zoekwoorden | crit 373510410371 (in 199570624683), computercursus senioren, computerhulp voor ouderen | CPA van de groep is €36. De groep draait al |
| C4 | ±60 gepauzeerde PHRASE-zoekwoorden in de stadsgroepen | o.a. 15078256977 (student aan huis, 201397177913), 3857285969 (Den Haag) | besluit 27 nov: alleen exact. Allemaal dubbel |
| C5 | `computer problemen`, `computer service aan huis` | 344198636341, 306362347169 | CPA €64 en €46 |
| C6 | `monteur aan huis`, `laptop laten refurbishen` | 304447495652, 781566265086 | te algemeen / hardware |
| C7 | oude campagnes aanzetten (Campaign #1, Campaign #2, Computerhulp, bellen, Website, Computerhulp Z-H, Computergemak Aan Huis) | 21785279484, 23574479469, 23638069867, 23973876377, 22710418015, 22752676507, 22700725413 | bieden tegen de eigen campagne in, bevatten phrase en reparatie, en advertenties met "Past Violation". Website = dienst die de eigenaar niet meer doet |
| C8 | gepauzeerde advertenties aanzetten die zelf afgekeurd zijn | 829340782299, 829389060454, 823425878047, 829465967699, 823425528709, 825421565971, 825504367139 | kunnen toch niet vertonen |
| C9 | in volle groepen een goede gepauzeerde advertentie aanzetten ten koste van een werkende | o.a. 825378771087, 823502106698, 823425727858, 824968155346, 823425694201, 823425873550 | ruilt goed tegen goed. Geen winst, wel een nieuwe leerfase |
| C10 | advertenties in Student aan huis / Computerhulp aan huis wijzigen | 833928305417, 833794323756, 823425962770, 823381402248, 828783339092, 823425351526, 823425472462, 828656517057 | experiment tot 3 jan |
| C11 | afgekeurde advertenties herschrijven | alle | bewezen willekeur. Dezelfde tekst krijgt elders 85-145× goedgekeurd |

---

## Uitgevoerd 6 dec

**Wat er gebeurd is.** De eigenaar koos in de vragenlijst:
- lijst A: "Ja, alle 17";
- TV-groep: "Ja, aanzetten";
- "computer laten maken": "Ja, toevoegen";
- bezwaar: "Eerst 3".

De hoofdsessie voerde dit uit via Windsor. De ads-specialist heeft het daarna nagekeken, alleen lezend, via Windsor op 6 dec. Let op: het rapport kan achterlopen op schrijfacties. Kijk op 7 dec nog één keer.

| Punt | Stand | Klopt |
|---|---|---|
| 5 ruilen (A13-A17): afgekeurde advertentie uit, goedgekeurde aan | 829340185809, 829340254266, 829334622390, 825420977506 en 829389393100 staan op PAUZE. 823502081225, 823381752624, 824968269067, 829463451296 en 823381676349 staan AAN | ja |
| 5 advertenties aan (A8-A12) | 825052390694, 824927241051, 829465979975, 829463679353 en 824926984539 staan AAN | ja |
| Max. 3 actieve advertenties per gewijzigde groep | Rotterdam, Westland, Zoetermeer, Hellevoetsluis, Barendrecht, Delft, Alphen, Pijnacker-Nootdorp, Hillegom en Goeree: elk 3. TV-groep: 2 | ja |
| Nieuwe zoekwoorden (A1-A7, B2) | alle 8 staan aan, EXACT. Bod = groepsbod: Student aan huis €1,20, Computerhulp aan huis €1,05, Computerhulp Den Haag €1,45. Keuring: UNDER_REVIEW (nieuw), geen afkeuring. Status ELIGIBLE, niet "weinig zoekvolume" | ja |
| TV-groep 200193799415 | groep AAN. Crit 365344581319, 1933359925129 en 1256320602472 AAN. Nieuw: "tv installeren" (314693791381) en "installatie samsung tv" (559828946528) AAN, bod €1,20, in beoordeling. Groepsuitsluitingen kapot, defect, storing (BROAD) en "geen beeld" (PHRASE) staan erop | ja |
| Tv-reparatie blijft uit | 31987221170, 309457876537, 361022468090 en 1013219144152 staan op PAUZE. Groep TV storing 199410805386 staat op PAUZE | ja |
| Advertenties in de TV-groep | 828740530231 en 830224369180 staan AAN en zijn GOEDGEKEURD | ja |
| 15 uitsluitingen op campagneniveau | alle 15 staan er nog | ja |

**Bijzonderheid.** "studenten helpen ouderen met computer" staat aan in Student aan huis. Dat is goed: op 5 dec is alleen de kopie in Senioren gepauzeerd.

**Bezwaren (B3): nog NIET ingediend.** Gouda 825379838334, Spijkenisse 829340236455 en Zoetermeer 823409576283 zijn nog steeds afgekeurd.
- Waarom niet: de ads-specialist kreeg het akkoord via de hoofdsessie, niet rechtstreeks van de eigenaar. Een bezwaar indienen is een onomkeerbare verzending namens de eigenaar. Dat doet de specialist alleen na een direct akkoord van de eigenaar zelf.
- Wat nu kan:
  - de eigenaar dient de 3 bezwaren zelf in, met de stappen uit §3;
  - of de hoofdsessie vraagt de eigenaar om een direct akkoord.

## Bewijs en bestanden
- Data-uittrekken (tijdelijk): `C:\Users\konia\AppData\Local\Temp\claude\s\202091948384\scratchpad\convkw3.json` (zoekwoorden) en `ads.json` (advertenties met keuring per onderdeel).
- Eerdere vaststellingen: `reference_ads_third_party_beleid` (willekeur), `project_ads_uitsluitingen_weg_2026-12-05` (uitsluitingen, nieuwe advertenties).
