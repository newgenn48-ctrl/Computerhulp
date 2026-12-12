# Meting: wat we weten, hoe, en wat niet

Beheerd door de data-analist. Bijgewerkt: 11 december 2026 (correctie honeypot 12 nov - 4 dec; GA4-verhouding na 4 dec; Windsor-cijfers tot 8 dec).

## Wat telt als conversie in Google Ads
- **"bevestiging (1)"**: een afgerond afspraakformulier. Dit is een echte aanvraag.
- **"Click to call (3)"**: een tik op het telefoonnummer op de site. Dit is GEEN gesprek. Of er gebeld is en hoe lang, weten we niet.
- **Belextensie in de advertentie:** `phone_calls` is 0 voor alle campagnes. Het gespreksrapport staat waarschijnlijk uit.
- **Google-doorschakelnummers bestaan niet in Nederland.** Google kan in Nederland dus geen echte gesprekken of gespreksduur meten. Daar is externe calltracking voor nodig, of een eigen logboek.
- Gevolg: slim bieden (Maximize Conversions / tCPA) stuurt op tikken in plaats van op klanten. Daarom staat de campagne op Manual CPC.

## Consent en klik-id
- Consent Mode staat op advanced: standaard "denied", met url_passthrough. `ads_data_redaction` staat sinds 24 nov 2026 op false.
- `components/ClickIdKeeper.tsx` houdt de gclid vast bij elke paginawissel.
- Onder ongeveer 700 advertentieklikken per 7 dagen modelleert Google niet. Conversies van bezoekers zonder toestemming kunnen dus deels onzichtbaar blijven.

## Basislijn (Ads, alle landingspagina's)
| Periode | Klikken | Conversies | CVR |
|---|---|---|---|
| 1 sep – 8 nov 2026 | 1.699 | 151 | 8,9% |
| 9 – 15 nov | 157 | 7 | 4,5% |
| 16 – 24 nov | 194 | 9 | 4,6% |
| 25 nov – 5 dec | 281 | 11 | 3,9% |

- De daling vanaf ~9-12 nov is geen toeval (samen z ≈ -4). Klikken, klikprijs (€1-1,25) en CTR bleven gelijk.
- **De daling begon al eerder:**
  - 4-9 nov: 6,4%;
  - 9-11 nov: 4,4%.

  Dat is vóór de sitewijzigingen. Wel viel het samen met Ads-wijzigingen:
  - 1 nov: Manual CPC met hogere boden;
  - 9 nov: 38 boden omlaag, en de groepen TV, Senioren, Hellevoetsluis en Barendrecht gepauzeerd.

  Of daardoor ander publiek klikte, is nog niet uitgezocht (V-3).
- **De daling per kanaal (conversierapport, 16 nov - 5 dec):**
  - formulieren vanaf de computer: van 9,8% naar 0,9% (p ≈ 0,0002);
  - beltikken op de telefoon: van 6,9% naar 3,1% (p ≈ 0,01);
  - formulieren vanaf de telefoon: niet gedaald.
- **Correctie 11 dec 2026 (herzien na controle):** het verborgen veld gaf al sinds april 2026 een bevestiging zonder mail (commit `add87cb`). Op 12 nov (commit `4eb43b6`) veranderde alleen de telling: Ads telde zo'n inzending niet meer als conversie. Het mailverlies liep dus van april tot 4 dec, niet alleen van 12 nov tot 4 dec. De daling op 12 nov was vooral het wegvallen van spookconversies. Zie `rapporten/2026-12-11-controle.md` (correctie 1).
- **Het formulier in twee stappen (15 nov) is een wijziging in het formulierpad.** De prijs stond sinds 16 sep al niet in de hero. Het terugbelformulier ontbrak van 24 okt tot 12 nov. E-mail was niet verplicht van 2 tot 16 nov. Zie `rapporten/2026-12-06-controle.md`.
- **Meetbreuken:**
  - 12-24 nov stond redaction aan;
  - sinds 4 dec telt `ClickIdKeeper` ook formulieren zonder toestemming mee. Ads-cijfers na 4 dec liggen daardoor hoger.
  - **Lokveld "website" (nieuw gevonden 6 dec, zie `rapporten/2026-12-06-highlevel-data.md`):**
    - tot 12 nov telde Ads een conversie als de browser het verborgen veld automatisch invulde, terwijl er géén mail kwam. De basislijn bevat dus spookconversies, vooral op de computer;
    - van april tot 4 dec: geen mail bij een ingevuld veld. Vanaf 12 nov telde Ads zo'n inzending ook niet meer;
    - sinds 4 dec heet het veld `controle`. De mail gaat altijd, met "[mogelijk spam]"; Ads telt hem niet.
- **4 weken tegenover 4 weken (getoetst):**

  | | 11 okt - 7 nov | 8 nov - 5 dec | |
  |---|---|---|---|
  | Klikken | 675 | 668 | gelijk |
  | Formulieren (Ads) | 25 | 15 | z = -1,6, niet zeker |
  | Beltikken (Ads) | 35 | 13 | z = -3,2, echt |
  | CVR | 8,9% | 4,2% | z = -3,5, echt |
  | GA4 `lead_form` | 13 | 15 | geen daling |

  De grootste val zit in de beltikken. Die bleven ook na 24 nov laag.
- **Sinds V-10 (6 dec 23:04)** bestaan `afspraak_stap1` en de mail "NIET AFGEMAAKT" niet meer.
- **Nog te bevestigen** met de echte aanvragen in de mailbox van de eigenaar, per week sinds september, en met het belregister van het 085-nummer.

## GA4
- Eigendom 462279890, meet-id G-HBG810CE11. Laadt via de gekoppelde Google-tag (`NEXT_PUBLIC_GA_ID` staat niet in productie).
- Ziet alleen bezoekers met toestemming: 267 sessies tegenover 668 advertentieklikken (8 nov - 5 dec). **Niet geschikt als meetlat voor een experiment.** Wel bruikbaar als richting.

## Livecontrole 6 dec (na V-10)
- Formulier: één scherm, 7 verplichte velden. De live code vuurt `lead_form` en `aDxYCK7Ct-gaEP-Qiqs-` op het serverantwoord, één keer, met `transaction_id`.
- gclid: blijft in de adresbalk van `/student-aan-huis` tot `/afspraak-maken`, en de Ads-ping draagt hem. Hij gaat ook mee in de mail.
- Consent: standaard "denied", redaction false, url_passthrough true.

## Wat converteert (1 sep – 5 dec)
- **Studentthema:** 48% van de klikken, 61% van de conversies, CVR 10,1%, CPA €11,2.
- **Zoektermen:**
  - "student aan huis kosten": 96 klikken, 10 conversies. Prijszoekers converteren goed.
  - Sterke stadstermen: computerhulp Den Haag, Leiden, Hellevoetsluis, Zoetermeer.
  - Zwak: senioren (CPA €38) en "pc hulp aan huis" (€26).
- **Landingspagina's:**
  - `/student-aan-huis` 8,1%
  - stadspagina's 7,7% (computerhulp) en 10,4% (student)
  - `/computerhulp-aan-huis` 5,4%
  - `/tarieven` 1,6%
  - dienstpagina's 3-5%
- **Dagdeel:**
  - Avond en ochtend zijn het sterkst.
  - 13-17 uur en 22-24 uur zijn het zwakst.
  - 00-07 uur staat uit.

## Regels om eerlijk te meten
- **Ruis:** bij ±25 aanvragen per week zegt één week niets. Oordeel op blokken van minimaal 4 weken, op account- of paginatypeniveau, nooit per stadsgroep.
- **Toetsen:** toets een verschil eerst, bijvoorbeeld met een binomiale z-toets, en wijs pas daarna een oorzaak aan.
- **Een wijziging beoordelen:** vergelijk dezelfde lengte periode voor en na, en sluit de eerste 3 dagen na de wijziging uit.
- **Tellingen:** tel nooit kliks op uit het zoektermrapport. Dat laat termen weg.

## Beoordeling van de experimenten (voorstel, 6 dec)
- 8 wijzigingen gingen op 5-6 dec live, met meetbreuken op 4 en 6 dec, en Kerst in de meetperiode. Een CVR-verschil op accountniveau is niet aan één wijziging toe te wijzen.
- V-10: formulieren per klik, zonder TV-groep en nieuwe zoekwoorden, 10 dec - 6 jan tegenover 28 dagen vóór 4 dec. Oordeel op 7 jan, niet op 3 jan (dan zijn het pas 25 dagen).
- Ads-wijzigingen: beoordelen op CTR, klikprijs en zoektermen, niet op CVR.

## Wat we nog missen
- Het **belregister** van het 085-nummer bij de telefoonaanbieder, per week. Dat laat zien of de val in de beltikken echt minder gesprekken is.
- Een **aanvragenlogboek** van de eigenaar: per aanvraag de datum, of het via de mail of de telefoon kwam, "hoe vond u ons?", of het een klus werd, en de omzet. Zonder dit logboek is de echte kosten per klus onbekend.
- Metingen uit het Bedrijfsprofiel: oproepen, routeverzoeken, websiteklikken.
- Search Console onder het account van de eigenaar. Nu is alleen de oude site daar zichtbaar.
