# Ads-startcheck, 11 december 2026

Door: ads-specialist. Alleen gelezen. Er is niets in Google Ads gewijzigd, en er is geen bevestigingstoken gebruikt.
Bron: Windsor `google_ads`, account 534-269-8180, campagne CHZH Zoeken 2026 (24221410009). Stand van 11 dec 2026.

Let op: de rapporten van 7 dec bestaan niet in de map. Daarom is alleen het rapport van 6 dec gebruikt.

Bewijsniveaus: GEMETEN (telling uit Windsor), GEOBSERVEERD (met id), AFGELEID (met link).

---

## Kort

1. **Alles staat op pauze.** De campagne CHZH Zoeken 2026 heeft status PAUSED. De oude campagnes ook. De groepen staan op AAN, maar die draaien dus niet. (GEOBSERVEERD)
2. **Het grootste risico in de tekst is "HBO-student".** Het staat in 263 van de 265 ingeschakelde advertenties. Of dat klopt, is nog een open besluit (besluiten.md, punt 13). (GEMETEN)
3. **Het beleid is streng en niet te repareren met tekst.** "Third-party consumer technical support" heeft geen uitzondering voor hulp aan huis. Dat is wat de afkeuringen verklaart. (AFGELEID, zie deel b)

---

## (a) Huidige staat

### Campagnes
| Campagne | Id | Status |
|---|---|---|
| CHZH Zoeken 2026 | 24221410009 | PAUSED (302 regels) |
| Campaign #1, #2, Website, Computerhulp Z-H, bellen, Computerhulp, Computergemak Aan Huis | 7 oude campagnes | allemaal PAUSED |
| CHZH | Computerhulp steden / Student aan huis / Diensten | PAUSED (oude concepten) |

- Bieding: MANUAL_CPC. (GEMETEN)
- Budget: het veld kwam leeg uit Windsor. Volgens het rapport van 6 dec gaat er gemiddeld ±€27 per dag uit van €60. (AFGELEID)

### Groepen en advertenties (CHZH Zoeken 2026)
- Groepen: 300 advertentieregels, 292 groepen op AAN. In 108 groepen staat minstens één ingeschakelde advertentie. (GEMETEN)
- Advertenties: 300 totaal. 265 staan op AAN, 35 op pauze. (GEMETEN)
- Keuring van alle 300: 189 goedgekeurd, 83 beperkt goedgekeurd, 28 afgekeurd. (GEMETEN)
- Max. 3 actieve advertenties per groep: nergens overschreden. 43 groepen zitten op precies 3. (GEMETEN)

### Afgekeurde advertenties
Alle 28 zijn afgekeurd onder `THIRD_PARTY_CONSUMER_TECHNICAL_SUPPORT` (23 keer) of `STALE_DISAPPROVAL` (5 keer). Dat is een afkeuring op advertentieniveau, dus voor alle landen. (GEMETEN)

Advertenties die zelf nog AAN staan, in groepen die AAN staan (12 stuks, GEOBSERVEERD):

| Ad-id | Groep (id) | Landingspagina |
|---|---|---|
| 828691488624 | Student aan huis (201397177913) | /student-aan-huis |
| 823381752624 | Computerhulp Zoetermeer (200797354478) | /computerhulp-aan-huis-zoetermeer |
| 824968355209 | Computerhulp Vlaardingen (200550913415) | /computerhulp-aan-huis-vlaardingen |
| 829463504561 | Computerhulp Vlaardingen (200550913415) | /computerhulp-aan-huis-vlaardingen |
| 825378605727 | Computerhulp Hillegom (200860041072) | /computerhulp-aan-huis-hillegom |
| 829340223978 | Computerhulp Gouda (199601124945) | /computerhulp-aan-huis-gouda |
| 830220779716 | Computerhulp Barendrecht (202959174849) | /computerhulp-aan-huis-barendrecht |
| 829389055906 | Computerhulp Noordwijk (198596038285) | /computerhulp-aan-huis-noordwijk |
| 824968308466 | Computerhulp Papendrecht (198596067085) | /computerhulp-aan-huis-papendrecht |
| 829463292677 | Computerhulp Alphen aan den Rijn (205406458012) | /computerhulp-aan-huis-alphen-aan-den-rijn |
| 829463301971 | Computerhulp Pijnacker-Nootdorp (199601185145) | /computerhulp-aan-huis-pijnacker-nootdorp |
| 829465979975 | Computerhulp Rotterdam (197663911577) | /computerhulp-aan-huis-rotterdam |

Let op: 828691488624 is de hoofdadvertentie van Student aan huis. Die is afgekeurd. Dat past niet bij het rapport van 6 dec, waar de nieuwe advertentie 833928305417 "beperkt" was. Dit moet de eigenaar in de UI controleren.

De exacte afgekeurde zinnen staan niet in Windsor. Het rapport van 6 dec heeft ze per onderdeel: "Pc-problemen? Wij komen langs", "Wifi, e-mail of printer", "Computer, tablet en telefoon" (833928305417). Die komen uit `2026-12-06-ads-accountanalyse.md`, niet uit deze run. (AFGELEID)

### Zoekwoorden (CHZH)
- 852 regels: 683 AAN, 144 pauze, 25 verwijderd. (GEMETEN)
- Van de AAN-regels zijn 675 EXACT en 4 zijn uitsluitingen op groepsniveau (TV-groep: defect, kapot, storing BROAD en "geen beeld" PHRASE). (GEMETEN)
- Groep Student aan huis, Computerhulp aan huis, Computerhulp Den Haag: de RSA-proef loopt tot 3 jan. Niet aanraken. (besluiten.md)

### Uitsluitingen op campagneniveau
15 reparatie-uitsluitingen staan er nog: repair, reparatie, repareren, reparaties, reparateur, laten repareren, computerreparatie, pcreparatie, computerreparaties, scherm kapot, scherm vervangen, laptopreparatie, repareert, computerreparateur, pc-reparatie. (GEMETEN, 15 van 15)

### Advertentieschema
De campagne heeft 8 regels voor het schema. Alle zeven dagen hebben hetzelfde venster (100-117). Eén regel is 0-0. De Windsor-code is niet eenduidig te lezen, dus dit is niet gecontroleerd. Controleer het schema in de UI. (NIET GEMETEN)

---

## (b) Het beleid

Bron: https://support.google.com/adspolicy/answer/13527027 (Google, beleid "Technical support services"). De woorden hieronder zijn via een fetch opgehaald. Controleer ze op de pagina zelf voordat je ze citeert.

- Regel: "Technical support for consumer technology products and online services offered by third-party providers is not allowed."
- Voorbeelden die niet mogen: "Online and offline technical support and troubleshooting", "Hardware repair services", "Software installations", vergelijkingssites voor technische hulp.
- Enige uitzondering: "Advertising of technical support services provided exclusively to businesses". Hulp aan huis voor particulieren valt er niet onder. (AFGELEID)
- Geen certificering genoemd op de pagina. (AFGELEID)

**Dit verklaart de afkeuringen.** Het gaat om de dienst, niet om de tekst. Het beleid noemt "Hardware repair" en "Software installations". Zinnen met "repareren" of "installeren" van software lopen dus het meeste risico. TV-werk (ophangen, aansluiten) staat niet letterlijk in de lijst. Of Google het als technische ondersteuning ziet, is onduidelijk. (AFGELEID)

**Dezelfde zin, tegengesteld oordeel.** Dit is gemeten in alle 300 advertenties:
- "Wij komen bij u thuis langs" (de zin uit de lijst): 95 goedgekeurd, 39 beperkt, 17 afgekeurd.
- Uit het rapport van 6 dec: "Computer, printer, internet, e-mail, tablet of telefoon. Wij komen bij u thuis langs." 117 keer goed en 27 keer afgekeurd. "U betaalt pas achteraf" 145 keer goed en 6 keer afgekeurd. (AFGELEID uit 6 dec)

Conclusie: herschrijven helpt niet. Een bezwaar is de enige route, en dat is een besluit van de eigenaar.

### Woorden: risico en veilig

| Woord | Risico | Gevonden in CHZH |
|---|---|---|
| repareren, reparatie, herstellen | hoog (hardware repair) | 0 ingeschakelde advertenties; alleen in gepauzeerde TV-storing-groep ("storing") |
| installeren (software) | hoog (software installations) | 1 treffer, "installatie" in TV-groep (TV-werk) |
| technische ondersteuning, storing oplossen | hoog | niet gevonden in ingeschakelde advertenties |
| "lost het op", "oplossen" | midden; de regels willen dit vermijden | 84 ingeschakelde advertenties |
| "HBO-student" | onwaar volgens besluit 6 dec, open besluit 13 | 263 van 265 |
| prijs of "wat kost" | eigenaarsregel | 2 advertenties: "geen vaste kosten en geen jaarbijdrage" (Senioren, Computerhulp Den Haag). Geen bedrag, wel grensgeval |
| tv, televisie | TV-werk mag; TV-reparatie niet | 81 ingeschakelde advertenties; de TV-storing-groep (gepauzeerd) heeft "TV zonder beeld, zenders kwijt of storing?" en "Wij stellen uw tv... opnieuw in" |
| student aan huis | mag volgens besluit | veilig |
| uitleg, persoonlijke hulp, samen instellen | veilig volgens regels.md | veel gebruikt |

Let op: "instellen" en "aansluiten" staan niet op de lijst van het beleid. Het blijft AFGELEID.

---

## (c) Fouten en conflicten

1. **Campagne staat uit.** Alle groepen op AAN maar de campagne op PAUSED. Dit is de bedoeling van de eigenaar. Niets aanzetten zonder akkoord.
2. **Afgekeurde advertentie in Student aan huis (828691488624) staat aan.** Niet in het rapport van 6 dec. Controleren.
3. **Reparatie-uitsluitingen werken op de campagne.** Alle 15 staan erin. Eén gat: "herstellen", "kapot" en "defect" staan niet op campagneniveau. Het zoektermrapport gaf voor 25 nov - 10 dec alleen nullen (0 vertoningen). Dat is niet betrouwbaar, dus het lekken is NIET GEMETEN. Het rapport van 6 dec gaf 0 van 83 reparatievertoningen op 6 dec. Opnieuw trekken voor het lekken.
4. **Geen dubbele zoekwoorden over de groepen.** Geen enkel exact-zoekwoord staat dubbel in twee ingeschakelde groepen. (GEMETEN)
5. **Groepen met meer dan 3 actieve RSA's:** geen. (GEMETEN)
6. **Match types.** Alles staat op EXACT. In de doorlichting van 2 dec (`project_ads_doorlichting_2026-12-02`) stond dat close variants beter converteerden dan exact. Dat is een conflict met het besluit van 27 nov. Dit is een besluit voor na 3 jan, niet nu.
7. **"Computer laten maken"** staat AAN in Computerhulp aan huis. Dat kan een reparatieintentie zijn. Het besluit van 6 dec was ja. Controleer de zoektermen.
8. **Tweede bedrijf in het account (Uw TV Monteur, 935-570-3911).** Niet gecontroleerd. De Windsor-aanvraag werd door de toestemmingscontrole geweigerd, en ik heb dat niet omzeild. De eigenaar moet zelf checken of dat account draait. Het beleid "Unfair advantage" zou kunnen gelden voor twee bedrijven van één eigenaar op dezelfde tv-termen. Dat is niet nagekeken. (AFGELEID)
9. **Meetbreuken.** 12 nov, 24 nov, 4 dec, en het nieuwe formulier van 6 dec (V-10). Beoordelen kan pas na 3 jan.

---

## (d) Startcheck

Volgorde van belang. Eerst de keuringen, dan de tekst, dan de campagne.

**Klopt al (niet aanpassen):**
- A-01: Alle reparatie-uitsluitingen (15 op campagneniveau) staan er. (GEMETEN)
- A-02: Geen enkele ingeschakelde advertentie noemt reparatie. (GEMETEN)
- A-03: Maximaal 3 actieve RSA's per groep. (GEMETEN)
- A-04: Geen dubbele exact-zoekwoorden over ingeschakelde groepen. (GEMETEN)
- A-05: Bieding is Manual CPC. (GEMETEN)
- A-06: Geen prijs in een bedrag in de advertenties. (GEMETEN; zie A-14 voor het grensgeval)

**Eerst beslissen (eigenaar):**
- A-07: Campagne aanzetten? Alles staat nu op pauze. Doe dat niet voordat de advertentie-kwestie uit A-08 en A-09 is beslist. Akkoord nodig, en een bevestigingstoken pas daarna.
- A-08: Afgekeurde advertenties. Dien het bezwaar in voor 3 advertenties: 825379838334 (Gouda), 829340236455 (Spijkenisse), 823409576283 (Zoetermeer). Die waren er in 6 dec, en zijn nu zo te zien ook nog afgekeurd. Daarna pas de rest. Dit doet de eigenaar zelf in de UI. (AFGELEID, bron: rapport 6 dec)
- A-09: Advertentie 828691488624 (Student aan huis, afgekeurd, AAN). Pauzeren of laten? Het besluit is aan de eigenaar; "niet ongevraagd pauzeren" geldt.
- A-10: "HBO-student" in 263 advertenties. Besluit 13 (open) moet eerst: is de eigenaar hbo-student? Pas daarna de tekstronde (na 3 jan, volgens besluit).
- A-11: "Lost het op" en "oplossen" in 84 advertenties. Vervangen door uitleg (regels.md). Dit is een tekstronde, na 3 jan.
- A-12: TV-groep. Die staat AAN (sinds 6 dec) met approved advertenties. De TV-storing-groep staat op pauze, en heeft tekst die naar reparatie neigt. Die houden op pauze. (eigenaar besliste 6 dec)
- A-13: Herstellen als uitsluiting toevoegen (BROAD). Advies van 6 dec: na 2 jan, niet nu, omdat de meting loopt.
- A-14: "geen vaste kosten en geen jaarbijdrage" in 2 advertenties. Geen bedrag. Eigenaar beslist of dit onder "geen prijzen" valt.
- A-15: "Computer laten maken" (B2). Aan laten, of uit? Het rapport van 6 dec zei ja. Eerst zoektermen controleren.

**Na 3 jan (als de meting klaar is):**
- A-16: Match types: exact of close variants. Bewijs ligt op tafel, de beslissing niet.
- A-17: Advertentieschema: Windsor is niet duidelijk. Controleer in de UI, daarna beoordelen op 2 jan.
- A-18: Budget: niet de rem (0% verloren op budget, rang 14-49%). Geen verhoging.
- A-19: Bieden op stadszoekwoorden waar rang de rem is. Pas na 3 jan.

**Niet doen:**
- A-20: Afgekeurde advertenties herschrijven. Dat helpt niet (zie deel b).
- A-21: Oude campagnes aanzetten. Die bieden tegen de eigen campagne in.
- A-22: Alle zoekwoorden uit het verleden terugzetten. Dat brengt reparatie en phrase-dubbelingen terug.

**Niet gecontroleerd in deze run:**
- Uw TV Monteur (935-570-3911). Geweigerd door de toestemmingscontrole.
- Zoektermen 25 nov - 10 dec (nullen).
- Keuringsreden per onderdeel (niet in Windsor).

---

## Bronnen
- Google, beleid technische ondersteuning: https://support.google.com/adspolicy/answer/13527027
- Interne bronnen: `kantoor/kennis/regels.md`, `kantoor/besluiten.md`, `kantoor/experimenten.md`, `kantoor/rapporten/2026-12-06-ads-accountanalyse.md`, `kantoor/rapporten/2026-12-06-ads-en-data.md`, `kantoor/rapporten/2026-12-06-highlevel-ads.md`.
