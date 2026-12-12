# De site en het bedrijf als geldsysteem

Bedrijfseconoom, 6 december 2026. Opdracht van de eigenaar: "het moet een systeem zijn van diensten en geld maken en winst".

Ik heb niets veranderd aan de site, de code of Google Ads. Ik heb geen prijzen veranderd. Alles hieronder is een voorstel met een berekening.

Bewijsniveaus: **GEMETEN** (uit data), **GEOBSERVEERD** (zelf gezien in code of kennisbank), **AFGELEID** (mijn redenering of aanname).

---

## In het kort

**De economie in vijf getallen**

| # | Getal | Waarde |
|---|---|---|
| 1 | Marge per klus, vóór advertentiekosten | ±€53,50 |
| 2 | Tijd per klus, alles meegerekend | ±2 uur (70 min bij de klant, 40 min rijden, 10 min regelen) |
| 3 | Netto per gewerkt uur via Ads, **nu** (kosten per aanvraag €27-33) | €2 tot €12 |
| 4 | Netto per gewerkt uur via Ads, **vóór half november** (€11-15) | €14 tot €20 |
| 5 | Netto per gewerkt uur via een klant die niets kost (terugkerend, doorverwezen, Bedrijfsprofiel, organisch) | €25 tot €27 |

**Wat dat betekent**
- Een klus via Ads levert nu bijna niets op. Dat komt door de lage conversie sinds half november, niet door de prijs.
- Een klant die niets kost, is per uur **twee tot tien keer** zoveel waard als een klant via Ads op dit moment.
- 6-7 klussen per dag kost bij 40 minuten rijden per klus **12 tot 14 uur per dag**. Het doel "6-7 klussen" lukt alleen als de reistijd omlaag gaat. De betere maatstaf is euro per uur.

**De drie grootste geldhefbomen**
1. **De conversie herstellen** (bundel van 12-16 nov terugdraaien). Levert ±€700 tot €1.450 extra marge per maand op, met hetzelfde advertentiebudget. Terugverdiend in minder dan een week.
2. **Een vaste routine na elke klus**: om een review vragen, een kaartje achterlaten, na een jaar een herinnering sturen. Daarnaast één keer de oude klanten een bericht sturen. Levert in de eerste maanden ±€800 tot €1.600 op. Na een jaar is dat ±€1.600 tot €2.900 per maand. Terugverdiend in de eerste week.
3. **Meer euro per uur**: per dag in één regio werken, en langere bezoeken via duidelijke pakketten. Netto per uur gaat van ±€26,50 naar ±€29 tot €32 (gratis kanaal). Dat is ±€480 tot €960 per maand bij 80 klussen. Er zijn geen kosten.

---

## 1. Aannames

| Aanname | Waarde | Bron |
|---|---|---|
| Prijs | €14,50 per kwartier, minimaal 3 kwartier, €12,50 voorrijkosten, incl. btw | GEOBSERVEERD, `lib/constants.ts` |
| Marge per klus | €53,50, het midden van €52-55 | kennisbank `bedrijf.md` |
| Hoe die marge ontstaat | Een gemiddelde klus van 4 kwartier kost €70,50 incl. btw. Dat is €58,26 zonder btw. Daar gaat ±€5 aan autokosten af (±20 km heen en terug). Dan blijft ±€53 over. Dat past bij €52-55. | AFGELEID. **De eigenaar moet dit bevestigen.** |
| Tijd bij de klant | 70 minuten: 60 minuten gefactureerd en 10 minuten niet (aankomen, afrekenen, praatje) | AFGELEID |
| Reistijd | **40 minuten per klus.** Het werkgebied is Zuid-Holland, 51 plaatsen, van Bollenstreek tot Gorinchem. Het midden van het werkgebied in de structured data ligt bij Delft. Een rit tussen twee klussen of van huis is gemiddeld 20-30 minuten. Daar komt parkeren bij. Ik reken ook met 25 en 60 minuten. | AFGELEID |
| Regelen per aanvraag | 10 minuten: telefoon, WhatsApp, inplannen. Dit geldt ook voor aanvragen die geen klus worden. | AFGELEID |
| Kosten per aanvraag via Ads | ±€11-15 vóór 9 nov, ±€27-33 daarna | GEMETEN, `meting.md` en het Ads-rapport van 6 dec |
| Deel van de aanvragen dat een klus wordt | **onbekend**. Ik reken met 60%, 75% en 90%. | |
| Werkdagen | 22 per maand | AFGELEID |

**Twee kanttekeningen bij de Ads-cijfers (GEOBSERVEERD in `meting.md`)**
- Een "conversie" is ook een tik op het telefoonnummer. Dat is nog geen gesprek. De echte kosten per aanvraag liggen daardoor hoger.
- Bellen vanuit de advertentie zelf wordt niet geteld. Op de telefoon kan dat veel zijn. Daardoor liggen de echte kosten juist lager.

Welke van de twee sterker is, weet niemand. Alleen het aanvragenlogboek (open besluit 3) lost dat op.

**Btw: een vraag die veel geld scheelt.** Het bedrijf heeft een btw-nummer. Valt de eigenaar nu onder de kleineondernemersregeling (KOR, omzet onder €20.000 per jaar)? Dan houdt hij nu de hele €70,50. Bij fulltime werken (±100 klussen per maand) komt de omzet ruim boven €20.000 per jaar. Vanaf dat moment gaat er 21% btw af, ±€12 per klus. Weet de eigenaar hoe het zit? Dit verandert alle getallen in dit rapport met ±20%.

---

## 2. Economie per klus en per uur

### Per kanaal (reistijd 40 minuten, klus van 1 uur)

Netto = marge €53,50 min advertentiekosten per klus. Advertentiekosten per klus = kosten per aanvraag ÷ deel dat een klus wordt.

| Kanaal | Klus uit aanvraag | Advertentiekosten per klus | Netto per klus | Tijd per klus | **Netto per gewerkt uur** |
|---|---|---|---|---|---|
| Ads vóór 9 nov (€13 per aanvraag) | 60% | €21,67 | €31,83 | 127 min | **€15,10** |
| | 75% | €17,33 | €36,17 | 123 min | **€17,60** |
| | 90% | €14,44 | €39,06 | 121 min | **€19,35** |
| Ads nu (€30 per aanvraag) | 60% | €50,00 | €3,50 | 127 min | **€1,65** |
| | 75% | €40,00 | €13,50 | 123 min | **€6,55** |
| | 90% | €33,33 | €20,17 | 121 min | **€10,00** |
| Ads nu, slechtste geval (€33, 60%) | | €55,00 | −€1,50 | | **−€0,70** |
| Gratis kanaal (terugkerend, doorverwezen, organisch) | 75-90% | €0 | €53,50 | 121-123 min | **€26-26,50** |
| Bedrijfsprofiel (incl. 1 uur per week onderhoud, ±10 klussen per maand) | 75% | €0 | €53,50 | ±150 min | **±€21,80** |

(AFGELEID, berekend uit de aannames hierboven)

**Conclusie.** Bij de huidige conversie verdient de eigenaar met een klus via Ads soms minder dan het minimumloon. Bij de conversie van vóór half november was dat €15-20 per uur. Een klant die niets kost, levert €26 per uur op.

### Reistijd en lengte van het bezoek wegen zwaarder dan je denkt

**Reistijd** (Ads €13 per aanvraag, 75% wordt klus):

| Reistijd per klus | 20 min | 25 min | 30 min | 40 min | 60 min |
|---|---|---|---|---|---|
| Netto per uur via Ads | €21,00 | €20,05 | €19,15 | €17,60 | €15,15 |
| Netto per uur, gratis klant | €31,75 | €30,25 | €28,90 | €26,50 | €22,75 |

**Lengte van het bezoek.** Het voorrijden en de reistijd zijn vast, dus elk extra kwartier is bijna pure winst (gratis klant, 40 minuten reistijd):

| Gefactureerd | Klant betaalt | Marge | Tijd totaal | **Netto per uur** | Idem via Ads (€13, 75%) |
|---|---|---|---|---|---|
| 3 kwartier | €56,00 | €41,28 | 105 min | **€23,60** | €13,70 |
| 1 uur | €70,50 | €53,26 | 120 min | **€26,60** | €18,00 |
| 1,5 uur | €99,50 | €77,23 | 150 min | **€30,90** | €24,00 |
| 2 uur | €128,50 | €101,20 | 180 min | **€33,70** | €28,00 |

(AFGELEID)

### Wat 6-7 klussen per dag betekent voor de dag

| Reistijd per klus | Tijd per klus | 5 klussen | 6 klussen |
|---|---|---|---|
| 40 min | ±2 uur | 10,3 uur | 12,3 uur |
| 25 min | ±1 u 50 | 9,0 uur | 10,8 uur |
| 20 min | ±1 u 45 | 8,6 uur | 10,3 uur |

**Conclusie.** Met de huidige spreiding over heel Zuid-Holland is 5 klussen per dag een volle werkdag. Voor 6-7 klussen moet de reistijd omlaag. Dat kan door per dag in één regio te werken (zie hefboom 3). Een beter doel dan "aantal klussen" is: **€250-300 netto per werkdag** (5 klussen × €53,50 = €267, zonder advertentiekosten).

---

## 3. Diensten

### Wat er op de site staat (GEOBSERVEERD)
- **10 dienstpagina's** in `app/diensten/`.
- **10 tegels** in `components/ServicesSection.tsx`. De homepage en de stadspagina's tonen de eerste 6.
- `/website-laten-maken` met `/offerte-aanvragen`.

Alle diensten hebben hetzelfde tarief. Wat per uur verschilt, is:
- hoe lang een bezoek duurt;
- hoe groot de kans is dat het niet lukt (dan betaalt de klant alleen de diagnose);
- of de klant terugkomt;
- of de dienst past bij wat de eigenaar wil doen.

De duur en de kansen hieronder zijn schattingen (AFGELEID). Het logboek moet ze bevestigen.

| Dienst | Typische duur | Kans dat het niet lukt | Klant komt terug | Past? | Per uur | Advies |
|---|---|---|---|---|---|---|
| Nieuwe computer of telefoon: alles overzetten | 1,5-2,5 uur | laag | hoog | ja | **beste** | Uitbouwen tot pakket (zie onder) |
| Computerles | 1-1,5 uur (staat zo op de pagina) | nvt | **zeer hoog** | ja | **zeer goed** | Uitbouwen tot lessenreeks |
| Computer en laptop: traag, opschonen | 1-1,5 uur | laag-midden | midden | ja | goed | Houden |
| Tablet en telefoon | 1-1,5 uur | laag | hoog | ja | goed | Houden |
| Foto's en back-up (het back-updeel) | 1 uur | laag | midden | ja | goed | Houden, "foto's veilig" voorop |
| Wifi en internet | 45-60 min | midden (storing bij de provider) | laag | ja | gemiddeld | Houden |
| E-mail en accounts | 45-60 min | midden (geblokkeerd account, wachten op de provider) | midden | ja | gemiddeld | Houden |
| Printer en scanner | 45 min | midden (printer is kapot) | laag | ja | laagste van de kern | Houden: vaak de eerste klus van een nieuwe klant |
| Computerhulp voor senioren | doelgroep, geen dienst | | | ja | | Houden als pagina. In Ads converteren seniorwoorden slecht (€38 per conversie, GEMETEN). |
| **Dataherstel van kapotte schijven** | onvoorspelbaar | **hoog** | laag | **nee**: grenst aan reparatie, risico op aansprakelijkheid | slecht | Schrappen: "data redden van kapotte harde schijf" en "schijf klonen voor vervanging" |
| **Smart home: thermostaat en videodeurbel installeren** | onvoorspelbaar | midden | laag | **nee**: installatiewerk (cv-ketel, bedrading) | slecht | Beperken tot koppelen en uitleggen, of weghalen. Ook staat in de tegel "Smart-tv installeren en koppelen" (TV!). |
| **Televisie** | | | | **nee**, eigenaar wil het niet | | Van de site halen (open besluit 6). Staat nog op `/diensten` (raster en lijst), op `/diensten/tv-installatie` ("tv aan de muur ophangen") en in de smart-home-tegel. |

**Wat niet-passende diensten kosten.** Weinig in euro's, maar wel tijd en vertrouwen:
- Een telefoontje over TV of een kapotte schijf dat je moet afwijzen, kost ±4 minuten.
- Een klus die "niet lukt", kost ±2 uur en levert alleen de diagnose op. Dat is ±€23 per uur of minder.
- Een teleurgestelde beller kan een slechte review geven.

Twee vragen aan de eigenaar:
- Gelden het minimum van 3 kwartier en de voorrijkosten ook als het niet lukt? Dat staat nergens duidelijk.
- Hoeveel van die telefoontjes krijgt hij per week?

### Hoort "website laten maken" op deze site? Nee, tenzij de eigenaar het bewust als tweede bedrijf wil.

Wat ik zag (GEOBSERVEERD):
- `/website-laten-maken` staat op `noindex` (`app/website-laten-maken/layout.tsx`).
- De pagina staat niet in de sitemap.
- Geen enkele pagina linkt ernaar. Alleen `StickyMobileBar` en `Breadcrumb` noemen het pad.

Er komt dus vrijwel niemand op. De pagina levert niets op, maar moet wel onderhouden worden:
- de eigen prijsconstante;
- het eigen formulier en `/api/offerte`;
- de eigen stijl (emoji en Engelse woorden als "Mobile First" en "SEO Proof").

Daarnaast past de pagina niet bij het merk: een site voor senioren met een B2B-dienst ernaast.

Berekening (AFGELEID):
- Een site van €795 kost ±15-25 uur werk. Dat is €32-53 per uur incl. btw.
- Dat is per uur iets meer dan een klus. Maar het neemt hele dagdelen in beslag die anders 2-3 klussen waren.
- En er is geen manier om klanten te krijgen: de pagina is niet vindbaar.

**Voorstel:**
- Weghalen met een 301 naar de homepage, of naar een eigen domein als de eigenaar dit wil blijven doen.
- **Vraag aan de eigenaar:** is er de afgelopen 6 maanden één offerteaanvraag binnengekomen?

### Wat ontbreekt: winstgevend en passend bij de doelgroep

Geen van deze voorstellen verandert de prijs. Het zijn manieren om hetzelfde tarief in te zetten voor langere, beter planbare bezoeken, en voor klanten die niets kosten.

| Voorstel | Wat het is | Berekening | Terugverdientijd |
|---|---|---|---|
| **1. "Nieuwe telefoon of computer? Wij zetten alles over"** | Een vaste dienst met de duur erbij: "meestal 1,5 tot 2 uur". Het is december: na de feestdagen hebben veel ouderen een nieuw apparaat. | Een bezoek van 2 uur levert €33,70 per uur op, een bezoek van 1 uur €26,60. Stel dat 10 klussen per maand zo'n pakket worden in plaats van een losse klus van 1 uur. Dat is 10 × €48 = **€480 extra marge per maand**, voor 10 extra uur werk. | Teksten: 2-3 uur werk voor het team, geen geld. Meteen. |
| **2. Lessenreeks** | "4 lessen van een uur, op een vaste dag." Geen korting en geen abonnement: de data worden in één keer gepland. De pagina zegt nu alleen "wilt u meer, dan plannen we gewoon verder". | Eén aanvraag levert 4 klussen op. Via Ads scheelt dat 3 × €17-40 = **€52-120 advertentiekosten per reeks**. Lessen kun je inplannen in de uren dat Ads zwak is (13-17 uur), zodat gaten in de agenda vol raken. 5 reeksen per maand = 20 klussen = €1.070 marge, waarvan ±€260-600 aan bespaarde advertentiekosten. | Meteen |
| **3. Cadeaubon "hulp aan huis"** | Voor kinderen van 45-60 (doelgroep 2) die iets willen geven aan hun ouder: Kerst, verjaardag, Moederdag en Vaderdag. Bijvoorbeeld een bon voor "een uur hulp, voorrijden inbegrepen" (€70,50, de huidige prijs). | Elke bon is een nieuwe klant zonder advertentiekosten (scheelt €17-40). Vaak volgt er een tweede bezoek. Bij 5-15 bonnen per maand rond de feestdagen is dat €270-800 marge. Kosten: een bon maken en een Tikkie sturen, ±15 minuten per bon. | Eerste bon. **Let op:** btw is verschuldigd bij de verkoop van de bon. Spreek een geldigheid af. Dit is nieuw beleid, dus eerst akkoord van de eigenaar. |
| **4. Jaarlijkse controle** | "Eén keer per jaar: alles bijgewerkt, back-up gecontroleerd, wachtwoorden op orde." Geen abonnement (dat blijft een verkoopargument): de klant krijgt na een jaar een herinnering en kiest zelf. | Uitgaande van 30% van de klanten die ingaan op de herinnering: bij 80 klanten per maand komen er na een jaar ±24 klussen per maand bij. Die kosten niets aan werving, dus €26 per uur. Ze zijn goed te plannen in rustige uren. | De herinnering kost 1-2 minuten per klant |
| **5. Vervolgafspraak aan het eind van het bezoek** | Bij elke klus vragen: "Zal ik over een maand terugkomen om te kijken of het goed gaat, en de rest uit te leggen?" | Stel dat 15% ja zegt: bij 80 klussen zijn dat 12 extra klussen per maand, ±€640 marge. | Meteen |
| **6. Familie op afstand** | Een zin op de site: "Woont uw vader of moeder in Zuid-Holland en u niet? U regelt de afspraak, wij gaan langs, en u kunt de betaling per Tikkie doen." | Dit is doelgroep 2. Die converteert via het formulier en geeft vaak meerdere opdrachten. Hoeveel het oplevert, weet ik niet. Kosten: één zin. | Meteen |

---

## 4. Prijs en prijsweergave

### Wat de klant echt betaalt, naast de concurrenten (incl. btw)

| Duur | **Wij** (€14,50, voorrijden €12,50) | Studentaanhuis zonder abonnement (€16, €12,50) | Studentaanhuis met abonnement (€12,75 + €21,50 per jaar) | Computerredder (€14,99, geen voorrijkosten, min. 3 kwartier) | De Helpende Student (€17,25 zonder lidmaatschap) | Hulpstation (vanaf €16, geen voorrijkosten) |
|---|---|---|---|---|---|---|
| 30 min | €56,00 (minimum) | €44,50 | €38,00 | €44,97 (minimum) | €34,50 | €32,00 |
| 45 min | **€56,00** | €60,50 | €50,75 | €44,97 | €51,75 | €48,00 |
| 1 uur | **€70,50** | €76,50 | €63,50 | €59,96 | €69,00 | €64,00 |
| 1,5 uur | **€99,50** | €108,50 | €89,00 | €89,94 | €103,50 | €96,00 |
| 2 uur | **€128,50** | €140,50 | €114,50 | €119,92 | €138,00 | €128,00 |

Prijzen uit `kennis/concurrenten.md` (sep-nov 2026). Die zijn niet opnieuw gecontroleerd. De minimumtijd van De Helpende Student en Hulpstation is onbekend; daarom staat bij 30 minuten de volle prijs zonder minimum.

Bij Studentaanhuis komt het abonnement van €21,50 per jaar nog bovenop het eerste bezoek. Een eerste bezoek van een uur kost daar dus €85.

### Hoe dat voelt
- **We zitten in het midden.** Een uur kost bij ons ±€6 minder dan bij de marktleider zonder abonnement. Het is ±€10,50 meer dan bij Computerredder. Die concurrent zet "Geen voorrijkosten" in elke advertentie (GEOBSERVEERD in `concurrenten.md`).
- **Het pijnpunt is niet het tarief, maar de extra regel.** "€14,50" voelt goedkoop. "Plus €12,50 voorrijkosten" en "minimaal 3 kwartier" voelen als drempels. Voor een senior die bang is voor onverwachte kosten, telt vooral: "wat betaal ik onderaan de streep?"
- **Wat wij hebben en anderen niet:** geen abonnement, geen toeslag in de avond of het weekend, betalen achteraf, en een lage rekening als het niet lukt. Dat zijn sterke punten. Maar ze werken alleen als de klant ze ziet op het moment dat hij twijfelt.

### Waar de prijs nu staat (GEOBSERVEERD)

| Plek | Wat er staat |
|---|---|
| Advertenties | Geen prijs (besluit eigenaar 6 dec) |
| Homepage | Geen prijsblok (besluit 3 dec). Alleen in de veelgestelde vragen, onderaan. |
| Stadspagina's en hubs (`CityPageTemplate.tsx`) | Prijsblok als **vijfde sectie**: hero, diensten, comfort, reviews, prijs. Op de telefoon is dat een paar schermen naar beneden. Er staat geen totaalbedrag. |
| `/tarieven` | €14,50 groot. Daaronder "alles bij elkaar vanaf €56,00" (regel 83 en 131). **Let op:** `bedrijf.md` zegt dat het totaal bewust níet op de tarievenkaart staat. Dat geldt voor `PricingSection`, maar op `/tarieven` staat het totaal wel. Graag rechtzetten in de kennisbank, of het besluit verduidelijken. |

### Kosten en baten van de plek (AFGELEID, met GEMETEN cijfers)

**Wat er gemeten is**
- Met de prijs in de hero (vóór 12 nov) was de conversie 8,9%. Daarna was die 3,9-4,6%. Andere wijzigingen vielen in dezelfde week, dus de prijs is niet de enige verdachte.
- Prijszoekers converteren juist goed: "student aan huis kosten" haalt 10 conversies op 96 klikken (10,4%).
- `/tarieven` als landingspagina converteert slecht: 1,6%. De prijs alleen verkoopt dus niet. De prijs **naast** vertrouwen verkoopt wel.

**Wat het kost om de prijs laag te zetten**
- Computerredder zet de prijs in de advertentie. Wij niet, dus de pagina moet dat werk doen.
- Wie de prijs niet snel vindt, gaat terug naar Google en klikt op de concurrent.
- Bij ±25 klikken per dag kost elk procentpunt conversie:
  - 0,25 aanvraag per dag;
  - dat is ±5,6 klussen per maand (75%);
  - dat is ±€300 marge per maand.

**Wat het oplevert om de prijs hoog te zetten**
- Minder telefoontjes die alleen over de prijs gaan.
- Rust voor de senior.

**Wat het kost om de prijs hoog te zetten**
- Een paar prijsgevoelige mensen haken af. Die kiezen toch voor Computerredder.

De som valt duidelijk uit in het voordeel van een prijsregel bovenaan. Dat is open besluit 1. Ik steun het.

### Voorstellen (geen prijswijziging zonder besluit)

| Voorstel | Wat de klant ziet | Wat het doet met de omzet | Mijn advies |
|---|---|---|---|
| **A. Alleen de weergave** (geen prijswijziging) | Bovenaan: "€14,50 per kwartier incl. btw · voorrijden €12,50 · u betaalt achteraf · lukt het niet, dan betaalt u alleen de diagnose". Dit hoort bij de bundel van open besluit 1. | Geen effect op de prijs. Conversie: zie hefboom 1. | **Ja, nu** |
| B. Voorrijkosten in het tarief: €17,50 per kwartier, geen voorrijkosten | 45 min: €52,50 (nu €56); 1 uur: €70 (nu €70,50); 1,5 uur: €105 (nu €99,50); 2 uur: €140 (nu €128,50) | Bij een gemiddelde klus van 4 kwartier bijna gelijk. Bij langere klussen meer. | **Nog niet.** In de vergelijking per kwartier wordt het dan het duurste tarief van de markt (€17,50 tegen €14,99). |
| C. "Eerste uur €69, alles inbegrepen, daarna €14,50 per kwartier" | Eén bedrag onderaan de streep. 1 uur: €69 (nu €70,50); 45 min: €69 (nu €56) | Als 30% van de klussen 3 kwartier is: gemiddeld ±€2,85 per klus extra incl. btw. Bij 100 klussen ±€240 per maand zonder btw. | **Testen na de bevriezing**, en alleen als het logboek laat zien hoe lang klussen echt duren. Het minimum gaat van 45 naar 60 minuten, en dat kan afschrikken. |

Verander de prijs niet tijdens de meting van de bundel. Dat gaat tegen de regel "één wijziging tegelijk" in, en dan is geen van beide meer te meten.

---

## 5. Groeikanalen buiten Ads

Ads heeft een plafond van ±3,5 klus per dag, ±77 per maand. Het doel is 6-7 per dag, ±130-150 per maand. Er moeten dus **±55-75 klussen per maand** uit andere kanalen komen.

### Wat realistisch is binnen 12 maanden

| Kanaal | Nu (geschat) | Over 12 maanden | Aannames | Geld per maand | Uren van de eigenaar per maand | € marge per uur eigenaarstijd* |
|---|---|---|---|---|---|---|
| **Oude klanten één keer een bericht sturen** | 0 | eenmalig 15-30 klussen | Er zijn ≥300 oud-klanten met een telefoonnummer. Dat leid ik af uit 52 Trustpilot-reviews en 31 reviews op het Bedrijfsprofiel: bij 10-15% die een review schrijft, zijn er 550-800 klanten geweest. Van wie een persoonlijk bericht krijgt, boekt 5-10%. | €0 | 7-8 uur, eenmalig | **€110-210** |
| **Terugkerende klanten** (kaartje of magneet, vervolgafspraak, herinnering na een jaar) | onbekend | 20-30 klussen | 25-35% van de klanten komt binnen 12 maanden terug als je erom vraagt (AFGELEID). Na een jaar: 80-100 klanten per maand × 30%. | €30-40 (kaartjes, ±€0,40 per stuk) | 3-4 (3 min per klus) | **€300-500** |
| **Om reviews vragen** (WhatsApp met link, direct na de klus) | ±31 op het Bedrijfsprofiel | +12-16 reviews per maand | 15-20% van wie het gevraagd wordt, schrijft er een. Na een jaar staan er ±180 reviews. | €0 | 2-3 | Telt mee bij het Bedrijfsprofiel |
| **Google Bedrijfsprofiel** (foto's, berichten, vragen beantwoorden, diensten invullen) | wordt niet gemeten | +5-15 klussen | Meer reviews en meer activiteit zorgen voor een hogere plek in Maps. Dat werkt het sterkst rond het verborgen adres. | €0 | 4-5 (1 uur per week) | **€60-190** |
| **Doorverwijzing** | onbekend | 7-12 klussen | 8-12% van de klanten brengt iemand mee, zeker als er een tweede kaartje "voor uw buren of familie" bij zit. | €20 (kaartjes) | ±0,5 | **€700+** |
| **Organisch zoekverkeer** | ±68 klikken per maand, ±3 klussen | 9-11 klussen | Van 68 naar 200-250 klikken per maand, bij 6% conversie en 75-80% klus. Bron: `bedrijf.md`, november ±200 klikken per kwartaal. | €0 (het team doet het werk) | 1-2 (akkoord geven) | **€250-500** |
| **Samen, na 12 maanden** | | **±41-68 klussen per maand (1,9-3,1 per dag)** | | ±€60 | ±12-15 | |

\* Marge per maand ÷ extra uren die de eigenaar zelf aan het kanaal besteedt. De uren voor de klus zelf zitten er niet in.

**Samen met Ads (3,5 per dag) komt dat op 5,4-6,6 klussen per dag.** Het doel is haalbaar in 12-18 maanden, en alleen aan de bovenkant. Dat lukt alleen als de reistijd omlaag gaat (zie de dagtabel in hoofdstuk 2).

### Volgorde: meeste geld per uur werk van de eigenaar
1. **Een routine na elke klus**: review vragen, twee kaartjes achterlaten, vervolgafspraak aanbieden. 3 minuten per klus, en het levert de grootste stroom op.
2. **Oude klanten één keer een bericht sturen**, persoonlijk en niet als massabericht. Doe dit in januari: dan hebben veel mensen een nieuw apparaat van de feestdagen. Vermeld dat ze zich kunnen afmelden. Check of de privacyverklaring dit toestaat.
3. **Herinnering na een jaar** (jaarlijkse controle).
4. **Bedrijfsprofiel**, 1 uur per week. Meet oproepen, routeverzoeken en websiteklikken. Zolang dat niet gebeurt, blijft dit kanaal onzichtbaar.
5. **Organisch**: het team doet het werk, de eigenaar geeft alleen akkoord. Dit gaat traag (3-9 maanden), maar wat het oplevert, blijft.
6. **Ads**: herstellen (hefboom 1), maar niet opschalen. Het budget van €60 per dag is nu niet de rem. Bij ±25 klikken per dag à €1,10 wordt maar ±€28 per dag uitgegeven (GEMETEN, afgeleid uit 281 klikken in 11 dagen).

**Een beloning voor doorverwijzen** (bijvoorbeeld €10 korting) is alleen een voorstel. Zo'n belofte heeft de eigenaar niet gedaan.
- Kosten: €10 per doorverwezen klus.
- Ter vergelijking: een klus via Ads kost nu €33-55.
- Netto per uur wordt dan ±€21,40. Dat is nog steeds meer dan via Ads.

---

## 6. De drie grootste geldhefbomen

### Hefboom 1: de conversie herstellen (bundel van 12-16 nov)
- **Wat:** dit is open besluit 1:
  - de prijsregel weer bovenaan;
  - het terugbelformulier terug;
  - e-mail weer vrijwillig.
  
  Daarna 4 weken niets veranderen.
- **Berekening:**
  - nu ±25 klikken per dag bij 3,9% = ±1 aanvraag per dag;
  - bij gedeeltelijk herstel naar 6,5%: +0,65 aanvraag per dag;
  - bij volledig herstel naar 8,9%: +1,25 per dag;
  - bij 75% klus is dat +14 tot +28 klussen per maand × €53,50 = **€730 tot €1.500 extra marge per maand**, met hetzelfde advertentiebudget.
  - Netto per uur via Ads gaat van ±€6,50 naar ±€15-17,50.
- **Kosten:** 2-3 uur bouwwerk voor het team, €0.
- **Terugverdientijd:** minder dan een week.
- **Risico:** het is niet bewezen dat juist deze drie wijzigingen de daling veroorzaakten (AFGELEID). Meet het 4 weken lang, de eerste 3 dagen niet meegerekend.

### Hefboom 2: klantwaarde, een routine na elke klus plus de oude klanten
- **Wat:**
  - direct na elke klus een WhatsApp met de reviewlink;
  - twee kaartjes achterlaten (één voor de klant, één "voor uw buren of familie");
  - een vervolgafspraak aanbieden;
  - na 11-12 maanden een herinnering sturen;
  - in januari één keer een persoonlijk bericht aan de oude klanten.
- **Berekening:**
  - De oude klanten: 15-30 klussen, eenmalig. Dat is **€800-1.600** voor 7-8 uur werk.
  - Daarna groeit het per maand: vervolgafspraak (±12) + terugkerend (oplopend tot 20-30) + doorverwijzing (7-12) + extra via het Bedrijfsprofiel (5-15).
  - Na 12 maanden: **±30-55 klussen per maand × €53,50 = €1.600-2.900 marge per maand**, zonder advertentiekosten.
- **Kosten:**
  - ±€50 eenmalig voor het ontwerp van de kaartjes, en ±€40 per maand om ze te drukken;
  - 3-5 minuten per klus (4-6 uur per maand).
- **Terugverdientijd:** de eerste week. Eén klus uit het bericht aan de oude klanten betaalt de kaartjes al.
- **Past bij de bevriezing:** ja. Hier verandert niets aan de site.

### Hefboom 3: meer euro per uur, door per dag in één regio te werken en langere bezoeken
- **Wat:**
  - **Per dag in één regio werken.** Bijvoorbeeld:
    - Noord: Leiden en de Bollenstreek;
    - Midden: Den Haag, Delft, Zoetermeer;
    - Zuid: Rotterdam, Dordrecht en de eilanden.
  
    Spoed blijft altijd mogelijk.
  - **Langere bezoeken via pakketten:** alles overzetten naar een nieuw apparaat, een lessenreeks, de jaarlijkse controle, een vervolgafspraak.
- **Berekening:**
  - Minder rijden: de reistijd gaat van 40 naar 25 minuten per klus. Dat scheelt 15 minuten per klus. Bij 80 klussen is dat **20 uur per maand**: ruimte voor ±10 extra klussen, ±€535.
  - Langere bezoeken: gemiddeld een half tot een heel kwartier meer per bezoek. Dat is €6-12 per klus extra zonder btw, **€480-960 per maand** bij 80 klussen.
  - Netto per uur: van €26,50 naar ±€29-32 (gratis klant), en van €17,60 naar ±€20-23 (Ads bij de oude conversie).
- **Kosten:** €0. De agenda moet anders, en het team schrijft de teksten voor de pakketten (±4-6 uur).
- **Terugverdientijd:** meteen.
- **Risico:** "meestal binnen 24 uur" kan in een afgelegen regio lastiger worden. Houd voor spoed altijd ruimte vrij. Verander de belofte niet zonder besluit.
- **Volgorde:**
  - De regioplanning kan nu: daar verandert niets aan de site.
  - De pakketten gaan op de dienstpagina's pas na de bevriezing van 4 weken (rond januari). Die bevriezing geldt voor de landingspagina's en de gedeelde componenten.

---

## 7. Vragen aan de eigenaar (die het meeste geld schelen)

1. **Klopt de marge van €53,50?** Rekent u met btw? Valt u onder de KOR, en wat gebeurt er als u boven €20.000 omzet komt?
2. **Aanvragenlogboek** (open besluit 3). Per aanvraag één regel:
   - de datum;
   - telefoon, formulier of WhatsApp;
   - "hoe vond u ons?";
   - werd het een klus (ja of nee);
   - hoeveel kwartier;
   - de reistijd.

   Zonder dit logboek blijven het deel dat een klus wordt en de echte kosten per klus een gok. Dan blijft ook elk getal in dit rapport een bandbreedte.
3. **Hoeveel oud-klanten** heeft u met een telefoonnummer?
4. **Website laten maken**: kwam daar het afgelopen half jaar iets binnen? Wilt u dit blijven doen?
5. **Als het niet lukt**: gelden het minimum en de voorrijkosten dan ook?
6. **Hoeveel telefoontjes per week** gaan over TV, reparaties of kapotte schijven?
7. **Mogen er pakketten en een cadeaubon komen?** Dat is nieuw aanbod, dus eerst uw akkoord.

---

## Bronnen
- `lib/constants.ts`
- `components/ServicesSection.tsx`
- `components/sections/PricingSection.tsx`
- `components/CityPageTemplate.tsx`
- `app/page.tsx`
- `app/tarieven/page.tsx`
- `app/diensten/*`
- `app/website-laten-maken/*` en `app/offerte-aanvragen/page.tsx`
- `app/voorwaarden/page.tsx`
- `kantoor/kennis/*`, `kantoor/besluiten.md`, `kantoor/experimenten.md`
- `kantoor/rapporten/2026-12-06-ads-en-data.md`

Ik heb geen externe bronnen opnieuw opgevraagd. De concurrentprijzen komen uit de kennisbank en moeten opnieuw gecontroleerd worden voordat iemand ze naar buiten gebruikt.
