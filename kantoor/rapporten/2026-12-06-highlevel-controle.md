# Controle van de vijf highlevel-rapporten, 6 december 2026

Door: controleur. Alleen gelezen. Zelf nagekeken: git (`4eb43b6`, `32d4c7f`, `f9ee821`, `b1f4675`, `app/layout.tsx`), de live site (`/tarieven`, `/student-aan-huis`, `/afspraak-maken`, alleen laden) en Windsor Ads (534-269-8180, conversies en klikken per groep).

## 1. De tegenstrijdigheid: waar zit de daling?

**Uitkomst: de data-analist heeft grotendeels gelijk. "Het is de site, V-10 is de hefboom" houdt niet stand.**

- **GEMETEN:** CVR halveerde (8,9% naar 4,2%, echt). Klikken gelijk.
- **Beltikken, het grootste deel:** 35 naar 13. Een kwart daarvan komt door de **Ads**: de TV-groep gaf in 11 okt-7 nov 7 beltikken op 99 klikken, daarna 0. **Zonder TV** blijft het: 28 beltikken op 576 klikken (4,9%) tegenover 13 op 630 (2,1%), z ≈ -2,6. Dat is nog steeds echt, en nog onverklaard. Ook "Student aan huis" zelf: 11 naar 4 beltikken bij gelijke klikken (218 tegenover 206). De belmeting zelf veranderde niet: dezelfde code sinds 15 sep (`ad4d95d`).
- **Formulieren:** 25 naar 15, niet zeker. **Lokveld-claim klopt** (`4eb43b6`, 12 nov): een gevuld veld "website" gaf 200 en de klant vuurde een conversie zonder mail. Maar diezelfde commit zegt ook: vóór 12 nov ging de gclid verloren bij iedereen zonder toestemming, dus formulieren van die bezoekers telden **nooit**. De oude basislijn heeft dus twee fouten die tegen elkaar in werken. De formulierdaling is niet te duiden.
- **Gecontroleerd en verworpen:** de prijs stond tussen 16 sep en 12 nov niet in de hero. Hij stond er alleen op 12 nov, ±10 uur (`4eb43b6` tot `32d4c7f`). De eerdere controle klopt hier.

**Gevolg voor V-10:** het formulier kan hooguit het formulierdeel terughalen, ±10 aanvragen per 4 weken. Niet de CVR van 9%. Leg dat nu vast: V-10 slaagt als de formulieren per klik (zonder TV en nieuwe zoekwoorden) weer rond 3,5% liggen. Blijft de totale CVR laag, dan is dat **geen** bewijs dat V-10 mislukt.

## 2. Oordeel per rapport

| Rapport | Oordeel | Reden |
|---|---|---|
| **Data** | **Houdbaar, bijstellen** | Zet er de tweede, tegengestelde meetbreuk bij (geen gclid zonder toestemming vóór 12 nov). Beoordeling V-10 op 7 jan: DOOR. |
| **Ads** | **Bijstellen** | "Klant haakt af na de klik, dus de site" is te stellig: een kwart van de beltikval is de TV-pauze (Ads). "+30 conversies bij herstel" hoort niet bij V-10. Basisblok 7 sep-4 okt (9,0%) is het beste blok; gebruik 11 okt-7 nov (8,9%), zoals de rest. Hefboom 2 en 3: DOOR, na 3 jan. "HBO-student in 251 advertenties": juist gezien, maar elke wijziging is een nieuwe keuring. Dat is een vraag voor de eigenaar, niet nu. |
| **Economie** | **Bijstellen** | Hefboom 1 (+€730-1.500) telt beltikken als klussen, rekent met 22 dagen terwijl Ads 7 dagen draait, en schrijft de hele daling aan V-10 toe. Realistisch voor V-10: +6-9 klussen per 4 weken, ±€300-500 per maand, als het werkt. Hefboom 2: reviewroutine DOOR; bericht aan oud-klanten EERST BEWIJS (Telecommunicatiewet: alleen met afmeldmogelijkheid, en "550-800 klanten" en "20-30 terugkerend per maand" hebben geen bron). Hefboom 3: mag openlijk opnieuw gevraagd worden. |
| **Conversie** | **Houdbaar, bijstellen** | De cookiemelding valt onder de bevriezing. Repareer hem alleen vóór 10 dec (de dagen die niet meetellen), anders verstoort hij V-10. "Altijd dezelfde dag" staat er met "(tussen 08:00 en 22:00)", dus minder ernstig. Gemist: "Onze HBO-student lost het op" op `/afspraak-maken` (ook Ads-beleid), en "€43,50 totaal" en "HBO-opleiding" in de gegevens voor Google (Offer- en FAQ-schema). Prijs in de hero na 3 jan: gaat in tegen het besluit van 12 nov, dus alleen als nieuw besluit. |
| **SEO** | **Houdbaar** | Klein: dienstpagina's krijgen Ads-klikken (CVR 3-5%). Wijzig ze niet vóór 3 jan, of haal ze uit de V-10-meting. "Herstel na de core update" is niet bewezen. Organisch: SEO ±7 klikken per week, economie ±6 en "-65%"; beide zijn ruwe schattingen. |

**Getallen tussen rapporten:** 9,0% en 8,9% kloppen allebei, maar horen bij andere periodes. Kies één basisblok: 11 okt-7 nov. "Klussen per week" (5-11) is overal AFGELEID, want niemand telt.

## 3. Staande besluiten en de bevriezing
- Geen rapport stelt reparaties, prijzen in advertenties, of phrase/broad voor. Goed.
- **"Allemaal nee" is nog niet bevestigd.** De conclusie "eigenaar is geen hbo-student" hangt aan die lezing. Vraag het eerst na.
- **Juridisch:** zonder €56 is "€43,50 totaal" het enige totaal, zonder de voorrijkosten. Risico: misleidende prijs (art. 6:193c lid 1 sub d BW, ACM). "HBO-student" terwijl de eigenaar dat niet is: misleiding over kwalificaties (art. 6:193c lid 1 sub f BW). De eigenaar zei "blijft staan"; het team mag dat niet stil omzetten. Kleinste oplossing binnen de bevriezing: **alleen het woord "totaal" schrappen**.

## 4. Ja/nee-vragen voor de eigenaar
1. Bedoelde u met "nee": ik ben géén hbo-student?
2. Mag het woord "totaal" achter €43,50 weg, op `/tarieven` en in de gegevens voor Google?
3. Mogen "HBO-student", "u krijgt de naam van de student" en "lost het op" van de site, alleen door ze te schrappen?
4. Wilt u bij uw telefoonaanbieder het aantal oproepen per week op het 085-nummer opvragen, vanaf oktober?
5. Mag de cookiemelding nog vóór 10 december gerepareerd worden?
6. Mag de hoofdcategorie van uw Bedrijfsprofiel van "Computerreparatie" naar "Computerondersteuning en -services"?
7. Zullen we na 3 januari de advertenties met "HBO-student" aanpassen, met het risico op een nieuwe keuring?

## Samenvatting
De CVR halveerde echt, maar vooral door minder beltikken, niet door het formulier. Een kwart van die val komt door de pauze van de TV-groep (Ads); de rest is echt en nog onverklaard. Het lokveld klopt in git, maar vóór 12 nov telden formulieren zonder toestemming ook helemaal niet. De oude formulierbasis is dus in twee richtingen fout. V-10 kan hooguit ±10 aanvragen per 4 weken terughalen; beoordeel het alleen op formulieren per klik, op 7 januari.
Data en SEO: houdbaar. Ads, economie en conversie: bijstellen. De eurobedragen voor V-10 zijn 2-3 keer te hoog.
Juridisch: "€43,50 totaal" is nu het enige totaal, en "HBO-student" klopt niet (art. 6:193c BW). Schrappen mag binnen de bevriezing, maar alleen met een ja van de eigenaar. Bevestig eerst wat "allemaal nee" betekende.
Het belregister van het 085-nummer is het belangrijkste ontbrekende bewijs.
