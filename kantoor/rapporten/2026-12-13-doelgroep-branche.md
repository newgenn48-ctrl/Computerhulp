# Wat werkt voor 55+ en voor hulp aan huis: ontwerp, vertrouwen, volgorde

Marktonderzoeker. Bronnen opgehaald in de week van 11 december 2026. Oude rapporten zijn niet als bron gebruikt.
Niets gewijzigd aan de site, de code of Ads. `kennis/doelgroep.md` en `kennis/concurrenten.md` zijn niet aangepast. Wat erin hoort, staat onderaan.

Bewijsniveaus: **GEOBSERVEERD** (zelf gezien in de code of op de live site), **BRON** (met link), **AFGELEID** (redenering, met aanname).

Let op de bevriezing tot en met 3 januari 2027 (`experimenten.md`). Alles hieronder dat de landingspagina's raakt, is een voorstel voor ná die datum. Sommige voorstellen raken een besluit dat "niet terugzetten zonder nieuw besluit" heeft. Dat staat er dan bij.

---

## 1. Ontwerp voor 55+ op telefoon en computer

**Wat de bronnen zeggen**

| Onderwerp | Wat werkt | Bron |
|---|---|---|
| Hoe groot het verschil is | 65-plussers slaagden in 55% van de taken, mensen van 21-55 in 75%. Ouderen deden er 43% langer over en maakten twee keer zoveel fouten (2,4 tegen 1,1). | NN/g, 28 mei 2013, https://www.nngroup.com/articles/usability-seniors-improvements/ |
| Letters | Standaardtekst minimaal 12 punt (ongeveer 16 px). Laat de bezoeker de tekst groter maken. Kleine letters en lichte tekstkleur bleven in elke onderzoeksronde een probleem, op de telefoon nog meer. | NN/g 2013 (zelfde link); NN/g, 8 sep 2019, https://www.nngroup.com/articles/usability-for-senior-citizens/ |
| Contrast | Gewone tekst minstens 4,5:1 (WCAG 1.4.3, niveau AA). Knoppen en iconen minstens 3:1. | W3C, https://www.w3.org/WAI/older-users/ (bijgewerkt 20 nov 2025); Vlaamse toolbox, https://www.vlaanderen.be/inter/toolbox-toegankelijke-steden-en-gemeenten/algemeen-bestuur-dienstverlening-en-communicatie/digitale-toegankelijkheid/aan-de-slag-met-toegankelijke-webinhoud |
| Tikdoelen | Wettelijke ondergrens (WCAG 2.2, 2.5.8, AA): 24 × 24 px. Strengere norm (2.5.5, AAA): 44 × 44 px. NN/g: minstens 1 × 1 cm, met ongeveer 2 mm ruimte ertussen; ouderen hebben baat bij grotere knoppen. | W3C, https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum ; NN/g, 5 mei 2019, https://www.nngroup.com/articles/touch-target-size/ |
| Navigatie | Geen uitklapmenu's en geen bewegende menu's. Houd de vaste stappen en de navigatie gelijk: ouderen schrijven stappen op, en die kloppen niet meer na een grote verbouwing. | NN/g 2013 |
| Formulieren | Wees soepel met invoer (streepjes, haakjes, spaties in een telefoonnummer). Foutmeldingen duidelijk, opvallend en makkelijk te herstellen. Het aantal velden telt zwaarder dan het aantal stappen. | NN/g 2013 en 2019; Baymard, https://baymard.com/blog/checkout-flow-statistics |
| Wat ouderen echt hinderen | Minder zicht en contrast, minder fijne motoriek, minder kortetermijngeheugen en sneller afgeleid. | W3C, https://www.w3.org/WAI/older-users/ |
| Telefoon of formulier | 62% van de SeniorWeb-leden (vooral 65+) heeft liever telefonisch contact, ook al maakt 71% wel eens online een afspraak. Alleen leden, dus niet voor alle ouderen. | SeniorWeb-peiling maart 2025 (694 mensen), persbericht mei 2025 via https://www.emerce.nl/?p=6106395 (de pagina laadde niet voor mij; cijfers uit de zoekresultaten) |

**Wat de site nu doet (GEOBSERVEERD)**
- Basislettergrootte is 16 px (`app/globals.css`, regel 80 en 139). Dat voldoet.
- De kleine kopjes boven secties (`.eyebrow`, `.section-eyebrow`) zijn 0,9 rem (14,4 px), in hoofdletters en met extra letterafstand (`globals.css`, regel 210-231). Dat is kleiner dan de rest en hoofdletters lezen minder snel. AFGELEID: ze zijn klein, maar het is geen hoofdtekst.
- De reviews staan in een carrousel ("Veeg opzij voor meer ervaringen", "1 van 8") op de live home en op `/student-aan-huis`. AFGELEID: NN/g raadt bewegende of verborgen bediening af bij ouderen; een veeg-carrousel verbergt 7 van de 8 reviews.
- Het afspraakformulier heeft 7 verplichte velden (`components/AfspraakForm.tsx`, regel 62). Foutmeldingen zijn concreet ("bijvoorbeeld 06-12345678") en de cursor springt naar het foute veld. Telefoon gebruikt `autoComplete="tel"` en `inputMode="tel"`. Dat sluit aan bij de bronnen. Of `validatePhone` spaties en streepjes accepteert, heb ik niet getest.

## 2. Vertrouwen bij een dienstverlener aan huis

**Wat de bronnen zeggen**

- **De Consumentenbond noemt de kenmerken van louche bedrijven aan huis** (BRON, 24 nov 2026, https://www.consumentenbond.nl/acties-claims/nieuws/2026/spoeddiensten, en bijgewerkt 14 apr 2026, https://www.consumentenbond.nl/verbouwen-en-klussen/pas-op-voor-louche-loodgieters):
  - "De websites van deze bedrijven lijken vaak op elkaar."
  - "De foto's zijn meestal niet echt."
  - "Ook gebruiken de bedrijven vaak een telefoonnummer dat begint met 085."
  - Geen KvK-nummer: bij 29 van de 50 gecontroleerde sites ontbrak het.
  - Advertenties bovenaan Google zijn een belangrijke oorzaak.
  - "Louche bedrijven zijn graag onvindbaar." Advies: controleer het adres, bijvoorbeeld op Google Maps.
  - Vraag in het eerste gesprek een duidelijke prijs, met voorrijkosten en btw.
- **NN/g, vier pijlers van vertrouwen** (BRON, 8 mei 2016, https://www.nngroup.com/articles/trustworthy-design/):
  1. verzorgd ontwerp, geen tikfouten of kapotte links;
  2. alles vooraf zeggen: tarief, wat erin zit, extra kosten. Een testpersoon zei "they don't state the rate here" en ging weg;
  3. laat het proces en de mensen zien die het werk doen, geen algemene sfeerfoto's;
  4. aanwezig op andere sites: reviews op een extern platform tellen zwaarder dan citaten op de eigen site.
- **Echte foto's worden bekeken, stockfoto's niet.** Bezoekers keken 10% langer naar portretten van echte medewerkers dan naar hun teksten, die 316% meer ruimte innamen. Algemene foto's van mensen werden overgeslagen (BRON, NN/g, 2010, nagekeken 2026, https://www.nngroup.com/articles/photos-as-web-content/).
- **Prijs.** De ACM: de verkoopprijs met btw en bijkomende kosten, "verplicht in elk aanbod" (BRON, https://www.acm.nl/nl/verkoop-aan-consumenten/consumenten-informeren/prijzen-vermelden, geen datum op de pagina). NN/g: wie geen prijs vindt, gaat naar een concurrent die hem wel toont; verborgen kosten maken een bedrijf ontwijkend (BRON, 2013, https://www.nngroup.com/articles/show-price/).
- **Reviews (VS).** 47% gebruikt geen bedrijf met minder dan 20 reviews; 74% kijkt naar reviews van de laatste 3 maanden; 80% kiest eerder een bedrijf dat op alle reviews reageert; 31% wil minstens 4,5 sterren (BRON, BrightLocal 2026, 1.002 Amerikanen, https://www.brightlocal.com/research/local-consumer-review-survey/). Past dit hier? Gedeeltelijk: Nederlandse cijfers heb ik niet gevonden. De richting (aantal, recent, reageren) is logisch, de precieze percentages niet overnemen.
- **Reviews op de eigen site (wet).** De ACM: "Leg uit hoe u ervoor zorgt dat de informatie echt is. Dit is verplicht als uw reviews echt lijken." En: "toon niet alleen reacties die u goed uitkomen", maak duidelijk welke reviews u toont (BRON, https://www.acm.nl/nl/verkoop-aan-consumenten/reclame-en-verleiden/online-beinvloeden/reviews-en-beoordelingen-gebruiken, geen datum).
- **Garantie.** De Consumentenbond: een goede offerte noemt de garantie en hoe lang die geldt (BRON, via zoekresultaat op https://www.consumentenbond.nl/verbouwen-en-klussen/schilder-of-klusjesman-vinden; pagina niet zelf geopend). Een garantie die niet klopt is misleiding; zie de huisregels.

**Wat de site nu doet (GEOBSERVEERD, live home en `/student-aan-huis`, 11 dec 2026)**
- KvK en btw-nummer staan in de footer. Goed: dat is wat de Consumentenbond als eerste controle noemt.
- Het hoofdnummer is een 085-nummer, in de header, de hero en de belbalk. Het 06-nummer staat alleen als WhatsApp-link in de footer.
- Geen straatadres. Wel een Google Maps-link in de footer. (Servicegebied zonder vestiging; zie `bedrijf.md`.)
- Geen naam of foto van de persoon die komt. De foto's zijn volgens hun alt-tekst "een HBO-student met een oudere klant". Of het echte klanten en echte bezoeken zijn, staat er niet bij.
- Reviews: "Uitstekend op Trustpilot" met link naar Trustpilot, 8 reviews in de carrousel (23 nov - 6 dec 2026). Geen score, geen aantal en geen zin over hoe de reviews gekozen zijn.
- De prijs staat niet in de hero. Op de home alleen in de FAQ ("€14,50 per kwartier, met een minimum van drie kwartier" en "€12,50 voorrijkosten"); op `/student-aan-huis` in "Wat het kost", de vijfde sectie.
- De live hero zegt nog "Meestal binnen 24 uur". Het besluit van 12 dec vervangt die zin; dat staat lokaal klaar, nog niet live (`experimenten.md`, rij 12 dec).

## 3. Volgorde van een lokale landingspagina

**Wat de bronnen zeggen**
- 57% van de kijktijd gaat naar het deel boven de vouw, 43% naar daaronder (2010: 80%). Zet de belangrijkste inhoud en de actie bovenaan (BRON, NN/g, 15 apr 2018, https://www.nngroup.com/articles/scrolling-and-attention/).
- Google Ads: kies een pagina die past bij de advertentie en het zoekwoord; zet belangrijke informatie bovenaan zodat men niet hoeft te zoeken; maak contact makkelijk; eenvoudige navigatie; overweeg echte reviews; geen volle pop-ups (BRON, https://support.google.com/google-ads/answer/6238826?hl=en).
- De Consumentenbond adviseert de klant om de totale prijs al in het eerste gesprek te vragen (zie §2). AFGELEID: wie de prijs al op de pagina ziet, hoeft dat niet te vragen; dat haalt een drempel voor het bellen weg.

**AFGELEID: een volgorde die bij deze bronnen past**
1. Boven de vouw: kop met plaats en dienst, één zin wat er gebeurt, de belknop en "Afspraak maken", één regel prijs (de ACM-zin), één regel bewijs (score en aantal op Trustpilot).
2. Daarna: wie komt er (echte foto, wat de helper wel en niet doet).
3. Reviews, met datum en link naar het platform.
4. Diensten in herkenbare woorden.
5. Hoe het werkt, en "zo herkent u ons" (zie O-3).
6. Plaats-specifieke tekst, FAQ, afsluitende knoppen.

Aanname: de bezoeker uit Ads beslist vooral op prijs, wie er komt en bewijs. Dat steunt op de bronnen hierboven en op `meting.md` ("student aan huis kosten": 96 klikken, 10 conversies). Getest is het niet.

**Huidige volgorde (GEOBSERVEERD)** op `/student-aan-huis` en de stadspagina's (`app/student-aan-huis/page.tsx` regel 162-199, `components/CityPageTemplate.tsx` regel 706-749): Hero, Diensten, Rustige uitleg, Reviews, Prijs, Zo werkt het. Prijs en bewijs komen dus pas na drie secties.

## 4. Branchevoorbeelden (live bekeken, 11 dec 2026)

**Computerredder.nl** (Zuid-Holland, studenten). https://www.computerredder.nl/
- Hero: kop, drie knoppen (bellen met een **06-nummer**, WhatsApp, afspraak) en direct de prijs: "€ 14,99 per kwartier" en "bezoek vanaf € 44,97 (3 kwartier), geen voorrijkosten".
- Echte-ogende foto's van student en klant aan de keukentafel, zonder namen.
- Terugbelformulier met maar twee verplichte velden (naam, telefoon) en adres optioneel.
- Zwak: 12 citaten met voornaam en plaats, zonder platform, score of aantal. Geen garantie. Geen straatadres; wel KvK en btw.

**Studentaanhuis.nl** (landelijk). https://www.studentaanhuis.nl/
- Bewijs bovenaan in cijfers: "9+ klantwaardering", "250.000+ klanten", "1000+ IT-studenten", Trustpilot "ruim 85.000+" en Google 9,2 uit "bijna 2.800". Dat zeggen ze zelf; de over-ons-tekst noemt "meer dan 100.000 Nederlanders", dat botst met 250.000+.
- Prijs open: €12,50 of €12,75 "Voorfietskosten" en €12,75 of €16,00 per kwartier, minimaal 30 minuten.
- Zwak: telefoon alleen ma-vr 09:00-17:30 en za 10:00-14:00. Het abonnement staat prominent.

**Digibuddy.nl** (Rotterdam en Zuid-Holland). https://www.digibuddy.nl/
- Een echt adres met winkel (Rozenlaan 15A, Rotterdam) en openingstijden van de winkel bovenaan.
- "Bekijk alle 465 reviews op Google", score 4,9. Vijf citaten met naam.
- Prijsberekening per apparaat ("Direct uw prijs zien").
- Zwak voor onze doelgroep: veel reparatie en abonnement; ook een 085-nummer; "Levenslange garantie" geldt voor onderdelen, niet voor hulp aan huis.

Wat deze drie samen laten zien (AFGELEID): wie zijn prijs open toont, zet hem bovenaan (Computerredder) of maakt hem tot een knop (Digibuddy). Bewijs wordt als getal getoond, met het platform erbij. Een vestiging of een 06-nummer is een vertrouwenssignaal dat wij niet hebben.

## 5. Voorstellen

Elk voorstel raakt de landingspagina's. Dus pas na 3 januari 2027, één tegelijk, met 4-6 weken meting (`README.md`).

**O-1. Prijsregel direct onder de knoppen.** De ACM-zin uit `regels.md` ("€56 voor het eerste bezoek van 3 kwartier, inclusief €12,50 voorrijkosten en btw. Daarna €14,50 per kwartier.") in één regel boven de vouw.
- Bewijs: ACM, NN/g show-price en trustworthy-design, Consumentenbond (vraag de totale prijs), Computerredder doet het. Prijszoekers converteren goed (`meting.md`).
- Botst met: "de prijs in de hero" weggehaald op 12 nov, niet terugzetten zonder nieuw besluit. Ook geen prijs in de ads (staat los hiervan). **Vraag aan de eigenaar.**
- Risico: wij zijn duurder dan Computerredder (€56 tegen €44,97). De bezoeker ziet dat dan meteen. Dat risico is er nu ook, alleen later op de pagina.
- Meten: beltikken en formulieren per klik, 4-6 weken voor en na.

**O-2. Echte foto's, en zeggen dat ze echt zijn.** Als de foto's echte bezoeken zijn: zet erbij "foto van een echt bezoek". Zijn het stockfoto's: vervang ze.
- Bewijs: Consumentenbond ("de foto's zijn meestal niet echt" bij louche bedrijven), NN/g (stock wordt overgeslagen).
- Naam en foto van de eigenaar zelf: de eigenaar wil dat niet (6 dec). Dit voorstel vraagt dat niet. **Vraag:** zijn de huidige foto's echte bezoeken?

**O-3. Een blok "Zo herkent u ons".** Kort, met alleen ware punten: KvK-nummer; wij bellen u nooit ongevraagd (besluit 11 dec); u betaalt pas achteraf, met pin, contant of Tikkie; vraag gerust om legitimatie.
- Bewijs: Consumentenbond (KvK, onvindbaarheid, 085), `doelgroep.md` (angst voor oplichting).
- Waarom: ons 085-nummer staat op de lijst van waarschuwingssignalen van de Consumentenbond. Dat kunnen we niet wegpraten, wel compenseren.
- **Vraag:** wil de eigenaar het 06-nummer ook zichtbaarder maken (niet alleen als WhatsApp)? Let op: dat verandert de belmeting.

**O-4. Reviews met getal, datum en uitleg.** Toon score en aantal op Trustpilot (nu niet zichtbaar), toon ze als lijst in plaats van een veeg-carrousel op de telefoon, en zet er een zin bij: "Alle reviews, ook kritische, staan op Trustpilot. Hier ziet u de laatste acht." Reageer op alle reviews.
- Bewijs: ACM (uitleggen hoe reviews echt zijn, niet alleen positieve), NN/g (externe reviews tellen zwaarder, geen bewegende bediening), BrightLocal (recent, aantal, reageren).
- Controleer vóór gebruik het actuele aantal en de score op Trustpilot (`bedrijf.md` noemt 53 en 4,8 op 6 dec).
- Een bewijsregel in de hero raakt het besluit "Trustpilot-link onder de heroknoppen weggehaald". **Vraag aan de eigenaar.**

**O-5. Volgorde: prijs en bewijs vóór de uitleg.** Op de landingspagina's "Wat het kost" en "Reviews" naar plek 2 en 3, "Rustige uitleg" naar later. Zie §3.
- Bewijs: NN/g (57% kijktijd boven de vouw), Google Ads-hulp (belangrijke info bovenaan).
- Alleen doen als O-1 niet doorgaat; samen zijn ze te veel voor één meting.

**O-6. Kleine leesbaarheidspunten** (geen conversiedoel, mag na de bevriezing in één keer):
- `.eyebrow` en `.section-eyebrow` naar minstens 16 px, of zonder hoofdletters;
- testen of het telefoonveld spaties, streepjes en +31 accepteert (NN/g: soepel met invoer).

## Wat in de kennisbank hoort (voorstel, niet doorgevoerd)
- `doelgroep.md`: de Consumentenbond-signalen van louche bedrijven (085, nepfoto's, geen KvK, onvindbaar); de ACM-regel over reviews op de eigen site.
- `concurrenten.md`: Computerredder heeft prijs in de hero en een 06-nummer, terugbelformulier met 2 verplichte velden; Digibuddy heeft winkeladres, 4,9 uit 465 Google-reviews en ook een 085-nummer; Studentaanhuis noemt nu "ruim 85.000+" Trustpilot-reviews (eerder ±94.000) en spreekt zichzelf tegen over het aantal klanten.

## Wat ik niet kon vinden
- Nederlandse cijfers over hoeveel reviews of welke score mensen nodig hebben.
- Een SeniorWeb-richtlijn voor het bouwen van websites. SeniorWeb geeft vooral tips aan gebruikers (inzoomen).
- Onderzoek dat de volgorde van secties bij lokale diensten echt test. De volgorde in §3 is daarom AFGELEID.
