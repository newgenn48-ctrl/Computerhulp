# Meting en cijfers op hoofdlijnen, 6 december 2026

Data-analist. Alleen gelezen. Bronnen: de code (`b1f4675`), de live site (alleen laden en netwerkverkeer, niets verstuurd), Windsor `google_ads` (account 534-269-8180) en `googleanalytics4` (462279890), en git log.

## 1. Scorekaart meting

| Onderdeel | Oordeel | Bewijs |
|---|---|---|
| Formulier telt bij succes | **Goed** | Code: na een `200` van `/api/afspraak` gaan `lead_form` en de Ads-conversie `aDxYCK7Ct-gaEP-Qiqs-` af, één keer, met `transaction_id`. Live bundel bevat precies dit, en geen `afspraak_stap1` meer. Live formulier: één scherm, 7 verplichte velden. Niet getest door te versturen (regel). |
| gclid blijft bewaard | **Goed** | Live getest met een nep-gclid: van `/student-aan-huis` naar `/afspraak-maken` blijft de gclid in de adresbalk, en de Ads-ping op `/afspraak-maken` draagt de gclid. De gclid gaat ook mee in de mail aan de eigenaar. |
| Consent | **Goed** | Live: standaard alles "denied", `ads_data_redaction` false, `url_passthrough` true. Zonder toestemming gaan er cookieloze pings uit, mét gclid. |
| Beltik | **Matig** | Telt een tik op het nummer, alleen op een aanraakscherm, max. 1 per pagina. Geen gesprek. Of er echt gebeld is, weten we niet. |
| GA4 | **Slecht als meetlat** | GA4 ziet alleen bezoekers die toestemming gaven: 267 sessies tegenover 668 advertentieklikken (8 nov - 5 dec). De maat "stap 1 tegenover afronden" uit `besluiten.md` bestaat niet meer: stap 1 is weg met V-10. |
| Echte aanvragen (mailbox) | **Slecht** | Niet geteld. Dit is de enige eerlijke maat, en die ontbreekt. |
| Lokveld (honeypot) tot 4 dec | **Slecht (verleden)** | Nieuwe meetbreuk, zie hieronder. |

**Nieuwe meetbreuk: het lokveld "website".** (GEMETEN in git, gevolg AFGELEID)
- **Tot 12 nov:** vulde de browser het verborgen veld "website" automatisch in, dan ging er géén mail uit, maar telde Ads wél een conversie.
- **12 nov - 4 dec:** geen mail én geen conversie. Zo'n aanvraag was helemaal weg.
- **Sinds 4 dec:** het veld heet `controle`. De mail gaat altijd, met "[mogelijk spam]" ervoor; Ads telt hem niet.

Gevolg: de basislijn van sep - okt bevat mogelijk "spookconversies", en dat juist op de computer, waar automatisch invullen veel gebeurt. Dat past bij de daling van formulieren vanaf de computer. Hoe groot dit is, weten we niet (AFGELEID).

## 2. Trend per week (Google Ads, maandag = start)

| Week | Klikken | Kosten | Formulier | Beltik | CVR | Kosten/conv. | GA4 `lead_form` | Meetbreuk / wijziging |
|---|---|---|---|---|---|---|---|---|
| 1 sep (6 d) | 135 | €111 | 7 | 7 | 10,4% | €8 | 1 | |
| 7 sep | 168 | €164 | 3 | 11 | 8,3% | €12 | 5 | |
| 14 sep | 167 | €135 | 4 | 5 | 5,4% | €15 | 8 | 15 sep: nieuwe meting en leadpad |
| 21 sep | 214 | €239 | 5 | 14 | 9,0% | €12 | 3 | |
| 28 sep | 250 | €287 | 10 | 20 | 11,9% | €10 | 6 | |
| 5 okt (5 d) | 97 | €112 | 3 | 2 | 5,1% | €22 | 3 | 5-6 okt geen klikken |
| 12 okt | 171 | €166 | 5 | 6 | 6,4% | €15 | 2 | |
| 19 okt | 170 | €148 | 6 | 7 | 7,6% | €11 | 1 | |
| 26 okt | 104 | €114 | 1 | 10 | 10,6% | €10 | 2 | |
| 2 nov | 234 | €319 | 12 | 13 | 10,7% | €13 | 7 | 1 nov: Manual CPC, hogere boden |
| 9 nov | 161 | €202 | 5 | 2 | 4,3% | €29 | 1 | **12 nov: redaction aan, lokveld telt niet meer** |
| 16 nov | 127 | €121 | 3 | 3 | 4,7% | €20 | 5 | 15 nov: formulier in 2 stappen |
| 23 nov | 196 | €236 | 4 | 3 | 3,6% | €34 | 5 | **24 nov: redaction uit** |
| 30 nov (t/m 6 dec) | 166 | €207 | 3 | 4 | 4,2% | €30 | 4 | **4 dec: ClickIdKeeper, lokveld hernoemd.** 5-6 dec: 6 Ads-wijzigingen. 6 dec 23:04: V-10 |

**Vier weken naast elkaar** (getoetst, Poisson/binomiaal):

| | 11 okt - 7 nov | 8 nov - 5 dec | Toets |
|---|---|---|---|
| Klikken | 675 | 668 | gelijk |
| Kosten | €734 | €792 | |
| Formulieren (Ads) | 25 | 15 | z = -1,6, **niet zeker** |
| Beltikken (Ads) | 35 | 13 | z = -3,2, **echt** |
| CVR | 8,9% | 4,2% | z = -3,5, **echt** |
| Kosten per conversie | €12,2 | €28,3 | |
| GA4 `lead_form` (alle kanalen, met toestemming) | 13 | 15 | geen daling |

**Wat opvalt:**
- De grootste val zit in de **beltikken**, niet in het formulier. Na 24 nov (redaction uit) bleven de beltikken laag: ±4 per week, eerst ±8. GA4 `tel_click` daalde ook, van 18 naar 9 (p ≈ 0,08).
- V-10 gaat alleen over het formulier. Ook als V-10 werkt, verklaart het dus maar een deel van de daling (AFGELEID).
- GA4 ziet geen daling in afgeronde formulieren. Dat wijst erop dat het formulierverlies in Ads deels in de meting zit (AFGELEID; GA4 telt alleen bezoekers met toestemming).

## 3. Zijn de experimenten eerlijk te beoordelen?

**Nee, niet op accountniveau.** Binnen 48 uur gingen 8 wijzigingen live, en ze worden allemaal op 2-3 jan beoordeeld:
- uitsluitingen;
- schema;
- nieuwe advertenties;
- lijst A;
- TV-groep;
- bezwaar;
- V-10;
- V-7.

Daarnaast lopen er twee meetbreuken: 4 dec (ClickIdKeeper en het lokveld) en 6 dec (stap 1 weg).

| Experiment | Eigen meetmaat, los te zien? | Probleem |
|---|---|---|
| V-10 formulier | Formulieren per klik, zonder TV-groep en nieuwe zoekwoorden | Meetbreuk 4 dec valt 2 dagen ervoor. Kerst valt in de periode. Zonder mailbox is meting niet van echt te scheiden. |
| Schema | CPA per dagdeel | Verschuift het verkeer, dus ook de CVR van V-10 |
| Uitsluitingen reparatie | Aandeel reparatietermen | Los te zien |
| Lijst A, nieuwe RSA's, bezwaar | Keuring, CTR, klikken per zoekwoord | Veranderen wie er klikt; niet beoordelen op CVR |
| TV-groep | Eigen groep | Los te zien, mits apart gehouden |

## 4. Risico's voor de beoordeling op 3 januari
1. **Te weinig dagen.** V-10 meet vanaf 10 dec. Op 3 jan zijn dat 25 dagen, geen 4 weken.
2. **Kerst en oud en nieuw** vallen in de meetperiode. De vergelijkingsperiode (8 nov - 5 dec) is zelf de "slechte" periode.
3. **Kleine aantallen.** ±15 formulieren per 4 weken. Pas een verdubbeling is aan te tonen.
4. **Een stijging kan meting zijn.** Sinds 4 dec telt Ads meer mee.
5. **Alles tegelijk.** Een betere CVR is niet aan V-10 toe te wijzen als het verkeer ook veranderde.

## 5. De 3 belangrijkste meet-acties
1. **Mailbox tellen**, per week sinds september: aanvragen, ook "[mogelijk spam]". Dat kost 15 minuten en is de enige eerlijke maat. Zonder deze telling is V-10 niet te beoordelen.
2. **Belregister van het 085-nummer** opvragen bij de telefoonaanbieder, per week sinds september. Daarmee is te zien of de val in de beltikken echt minder gesprekken is. Het is de grootste onverklaarde daling.
3. **Beoordeling vooraf vastleggen:** V-10 op 7 jan, over 10 dec - 6 jan tegenover 28 dagen vóór 4 dec, alleen formulieren, zonder de TV-groep en de nieuwe zoekwoorden. De Ads-wijzigingen beoordelen op CTR, klikprijs en zoektermen, niet op CVR. Zet de lokveld-meetbreuk in `experimenten.md`.

## Samenvatting
De meting werkt nu. Het formulier vuurt `lead_form` en de Ads-conversie één keer bij succes. De gclid blijft live bewaard tot `/afspraak-maken`, en consent staat goed. Ads-cijfers 4 weken tegenover 4 weken: klikken gelijk (675 tegenover 668), CVR van 8,9% naar 4,2% (echt). De val zit vooral in de beltikken (35 naar 13, echt), en minder in de formulieren (25 naar 15, niet zeker). GA4 ziet geen daling in formulieren. Nieuw: tot 12 nov telde Ads lokveld-treffers als conversie zonder dat er een mail kwam, dus de basislijn is mogelijk te hoog (AFGELEID). Acht wijzigingen en twee meetbreuken vallen in dezelfde week, met Kerst erbij. Op 3 jan is V-10 daardoor niet eerlijk te beoordelen. Tel de mailbox, vraag het belregister op en leg de beoordeling nu vast.
