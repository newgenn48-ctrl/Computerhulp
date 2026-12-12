# Besluitenlog

Nieuwste bovenaan. Per besluit:
- datum en wat er besloten is;
- door wie (eigenaar);
- de reden;
- het advies van het team, als dat anders was;
- hoe en wanneer we het effect meten.

## Open besluiten (wachten op de eigenaar)
1. **Formulier terug naar één scherm (V-10).** Het advies van 6 dec om de "bundel 12-16 nov" terug te draaien (prijsregel, terugbelformulier, e-mail vrijwillig) is **ingetrokken**. Volgens de controle was geen van de drie een terugkeer naar de gemeten stand. Wat overblijft:
   - het formulier in twee stappen van 15 nov terug naar één scherm;
   - pas nadat V-1 laat zien wat de mails "NIET AFGEMAAKT" opleveren.
2. **Echte aanvragen tellen (V-1).** Kan de eigenaar de aanvragen per week sinds september tellen? Ook de mails "NIET AFGEMAAKT", en één week de gemiste oproepen.
3. **Aanvragenlogboek.** Wil de eigenaar per aanvraag een regel bijhouden?
4. **Wie komt er langs?** De eigenaar doet alle klussen zelf, en de reviews noemen hem bij naam. De site zegt "onze HBO-studenten". Mag de eigenaar met naam en foto op de site?
5. **Wat betaalt de klant als het niet lukt?** Komt de 30-dagenbelofte terug?
6. **TV-groep in Ads.** Blijft gepauzeerd. Op 21 nov wilde de eigenaar de tv-zoekwoorden niet, en Uw TV Monteur in hetzelfde account doet tv-werk al. Alleen weer aanzetten als de eigenaar dat zelf vraagt. Dan wel de tv-reparatietermen uitsluiten.
7. **Reparatiewoorden** op de landingspagina's: laten staan, of aanpassen voor de Google-keuring?
8. **51 studentstadspagina's** op noindex, of houden? Wordt `computergemakaanhuis.nl` doorgestuurd?
9. **Terugbelnummer** voor de bevestigingspagina.
10. **Afzegregeling** (€43,50 binnen 24 uur) botst met "geen verplichtingen".
11. **Bedrijfsprofiel (V-2, V-12).** Eigenaar kijkt na: aantal Google-reviews, publieke sterren, hoofdcategorie ("Computerreparatie"?). Eerst een schermafbeelding van Prestaties, daarna de categorie aanpassen.
12. **Totaal €56 op `/tarieven`.** Laten staan (advies: ja, de ACM wil voorrijkosten in de prijs). "€43,50 totaal" gaat weg.
13. **Eigenaar zelf hbo-student?** Volgens een notitie van 9 nov wel. Bevestigen, want de tekst van V-5 hangt ervan af.
14. **Diensten die je niet doet (V-7):** thermostaat, videodeurbel, netwerkkabels, dataherstel van een kapotte schijf, "website laten maken", werkplaats, bedrijfsoffertes.
15. **Oude site `computergemakaanhuis.nl`:** komen daar nog aanvragen binnen? Zo niet, dan alles 301 naar de nieuwe site (V-8).
16. **Btw en KOR.** Valt de eigenaar onder de kleineondernemersregeling?
17. **Voicemail met terugbelbelofte (V-13),** na een week gemiste oproepen tellen.
18. **Cadeaubon en vervolgafspraak/jaarcontrole** als nieuw aanbod (later, na de meting).

## Genomen besluiten (recent)
- **2026-12-13 (eigenaar, volgorde en overtuiging)**
  - Bronrapport: kantoor/rapporten/2026-12-13-volgorde-overtuiging.md.
  - Nee: de prijs gaat niet in de hero. Nee: geen naam of foto van de helper op de site. Nee: "wat als het niet lukt" komt niet in de hero.
  - Ja: de tijdsbelofte ("vaak vandaag of morgen") houden we bij, met een meting. Ja: /tarieven, /contact en de dienstpagina's mogen nu veranderen.
  - Doorvoeren (uitzondering op de bevriezing, door de eigenaar gegeven): op landingspagina's de prijssectie direct na Diensten en de reviews direct na de prijs. Op /tarieven de €56-zin in het eerste scherm, een belknop na het prijsblok en het KvK-nummer in het prijsblok. Op /contact de belknop boven de vouw op de telefoon.
  - Niet doen: foto's, namen, prijs in de hero.
- **2026-12-13 (eigenaar, "fix alle punten" uit de ontwerpanalyse)**
  - Logo in de koptekst uitgelijnd met de tekst. Telefoon: "Bel" naast het icoon. Computer: belknop vóór "Afspraak maken", witte knop met blauwe rand.
  - Pillen onder de knoppen: telefoon één kolom, computer twee kolommen.
  - Eén kopstijl: alle hero-koppen met de blauwe markering. Op licht (tarieven, contact) in donkere letters.
  - Tikdoelen van links en labels minimaal 44 px. Labels boven koppen 16 px.
  - Contactpagina: marge van 16 px op telefoon. Breadcrumb zonder grijze band.
  - Honeypot-veld op /afspraak-maken verborgen.
  - Niet gedaan: de lokale foto's en signalen per stad (D-10), want die vragen foto's en inhoud van de eigenaar.
  - Meetbreuk: de koptekst, pillen en hero raken de bevroren landingspagina's. Zie experimenten.md, rij van 13 dec.
- **2026-12-13 (eigenaar, reviews en voordeel)**
  - Op telefoon is de teller "X van Y" bij de reviews weg. Vegen en de pijltjes blijven.
  - De lange zin "Hulp komt vaak op dezelfde dag of de volgende dag, met flexibele afspraken" is in het zichtbare deel vervangen door "Vaak vandaag of morgen geholpen", als voordeel-pil op de landingspagina's. Metadata, schema en FAQ houden de lange vorm.
  - "Binnen 24 uur" is niet gebruikt, omdat dat het besluit van 12 dec tegenspreekt.
  - Meetbreuk: zie experimenten.md, rij van 13 dec.
- **2026-12-13 (eigenaar, sterren terug in de hero)**
  - De sterren "4,8 · Uitstekend op Trustpilot (53 beoordelingen)" staan weer boven de knoppen in `components/sections/Hero.tsx`. Dit draait het besluit van 5 dec om; dat is expliciet door de eigenaar gevraagd.
  - Score en aantal komen uit `lib/testimonials.ts` (6 dec 2026). De score moet bij elke wijziging worden nagekeken op Trustpilot.
  - Geen link, zodat het geen navigatie-element wordt.
  - Meetbreuk: zet dit in experimenten.md. Het conversieadvies van 6 dec (conversie-specialist) was om dit als losse test te doen, niet blijvend. Dat is aan de eigenaar.
- **2026-12-13 (eigenaar, tijden)**
  - Reactietijden (contact, WhatsApp, e-mail, offertes) zijn "binnen enkele uren". Doorgevoerd lokaal.
  - Oplostijd: "de meeste problemen worden binnen de minimale afname opgelost" (minimale afname is 3 kwartier). Doorgevoerd lokaal op de plekken met een duurclaim.
  - De afspraak-claim ("vaak op dezelfde dag of de volgende dag, met flexibele afspraken") blijft staan.
  - Meetbreuk: zie experimenten.md, rij van 12 dec.
- **2026-12-12 (eigenaar, akkoord op het structuur- en designplan)**
  - Er zijn geen annuleringskosten. De zin over een annuleringsbedrag van €43,50 gaat weg. Open besluit 10 (afzegregeling) is hiermee beantwoord.
  - Hulp komt vaak op dezelfde dag of de volgende dag, met flexibele afspraken. Dat vervangt "binnen 24 uur" en "binnen een uur" als claim over snelheid. Het besluit van 11 dec ("terugbellen binnen een uur en langs komen binnen 24 uur klopt") vervalt hiermee.
  - Bevriezing: het gaat om het schrappen of corrigeren van claims die de eigenaar zelf onjuist vindt. Dat mag ook op bevroren pagina's. Header-aria-labels mogen (toegankelijkheid).
  - Het team voert de overige punten uit die de eigenaar heeft goedgekeurd: schrappen van onware zinnen op bevroren pagina's, de code-opmerkingen, en de Engelse aria-labels in de header. Layout en volgorde van secties blijven tot 3 januari 2027.
  - **Meetbreuk:** de claim over snelheid verandert op de bevroren landingspagina's. Vermeld dat in experimenten.md bij elke vergelijking van voor en na.
- **2026-12-11 (eigenaar, antwoorden op het plan)**
  - Akkoord: weg met "goedkoper" en de twee vragen eromheen op /waarom-ons; weg met "€43,50 totaal" (ook in schema's). Doorgevoerd lokaal, nog niet gecommit.
  - Prijs terug op /tarieven: "€56 voor het eerste bezoek van 3 kwartier, inclusief €12,50 voorrijkosten en btw. Daarna €14,50 per kwartier." Doorgevoerd lokaal.
  - Geen aansprakelijkheidsverzekering. Die wordt nergens genoemd; de voorwaarden zeggen nu "beperkt tot het bedrag van de factuur".
  - De studenten die komen zijn HBO ICT-studenten. "HBO ICT-student" klopt en mag op de site en in de ads. Doorgevoerd op /afspraak-maken, op de bevestigingspagina en in de klantmail (HTML en platte tekst).
  - "Bij spoed vaak nog dezelfde dag" klopt; teruggezet op /waarom-ons.
  - Smart home en dataherstel blijven in het aanbod.
  - Het terugbellen binnen een uur en langs komen binnen 24 uur klopt.
  - De eigenaar belt nooit klanten die zelf geen contact zochten.
  - Geen KOR.
  - Mails "Nieuwe hulpvraag" per week tellen en het Bedrijfsprofiel nakijken: ja (de eigenaar doet dat zelf).
  - Advertenties: de eigenaar doet de ads zelf. Het team wijzigt niets in Google Ads; voorstellen A-1 tot A-6 zijn ter beoordeling.
  - Privacyverklaring: de zin over het gclid en de meting staat erin, met de cookiezin aangepast (Google Ads-meting alleen na toestemming, anders anoniem zonder cookies). **Eigenaar: lees de tekst na op juridische juistheid.**
- **2026-12-06 (avond)** Eigenaar: "Ja, allebei", op twee vragen die vallen onder de uitzonderingen op de bevriezing.
  - **Cookiemelding:** op 360 px ligt hij over de afspraakknop en het e-mailveld. Dat repareren, want het is een fout die bezoekers tegenhoudt.
  - **Onware zinnen schrappen**, zonder nieuwe beloftes:
    - "(€43,50 totaal)" op /tarieven;
    - "altijd dezelfde dag" op /afspraak-maken;
    - "U krijgt vooraf de naam van de student" op /student-aan-huis en de studentstadspagina's;
    - "Onze HBO-student" op /afspraak-bevestiging;
    - "Ons team" en de kop "Onze garanties" op /over-ons.
  - Dit gaat deels in tegen het eerdere besluit "onware teksten blijven staan" (6 dec). De eigenaar koos nu zelf.
  - "HBO-student" op de 100+ andere pagina's en in de advertenties volgt pas na 3 jan.
- **2026-12-06** **Ads, op basis van `rapporten/2026-12-06-ads-accountanalyse.md`.** De eigenaar koos zelf in de vragenlijst. Opdracht: "zet al de ads aan en de zoekwoorden die ooit conversies hebben gemaakt. en los de afgekeurde ads op".
  - **Lijst A (17):** ja. 7 nieuwe exact-zoekwoorden, 5 advertenties aan, 5 ruilen van een afgekeurde voor een goedgekeurde.
  - **TV-groep "TV installatie" (200193799415):** aan, met 3 gepauzeerde tv-zoekwoorden, 2 nieuwe en uitsluitingen tegen tv-reparatie. Dit vervangt open besluit 6 en de pauze van 21 nov. Risico: Uw TV Monteur biedt op dezelfde termen (Googles regel "Unfair advantage").
  - **"computer laten maken":** ja, als exact zoekwoord in Computerhulp aan huis. Advies team was nee (vaak reparatie-intentie).
  - **Bezwaar:** eerst 3 (Gouda 825379838334, Spijkenisse 829340236455, Zoetermeer 823409576283), de rest na de uitslag.
  - **Niet:** reparatie, oude campagnes, phrase-dubbelingen en senioren-extra's (lijst C).
  - **Meten:** het schema en V-10 beoordelen we zonder de TV-groep.
- **2026-12-06** **Afspraakformulier terug naar één scherm (V-10).** Eigenaar: "Ja, bouwen".
  - Velden zoals in de gemeten basis (sep - okt, `f9ee821`), e-mail verplicht.
  - Eerst lokaal bouwen en testen; de eigenaar bekijkt het, daarna pas live.
  - Na livegang 4 weken bevriezing (zie `experimenten.md`).
  - Meten: formulieren vanaf de computer en de mailbox, de eerste 3 dagen niet meegeteld.
- **2026-12-06** De eigenaar antwoordde op de acht vragen van het plan van 6 dec: "de vragen allemaal nee". De teamleider leest dat zo (nog te bevestigen):
  - **Niet tellen** van mails of gemiste oproepen, en geen logboek. Advies team: wel tellen. Gevolg: V-10 (formulier) is alleen te beoordelen met de verhouding stap 1 tegenover afronden in GA4.
  - **Bedrijfsprofiel niet nakijken.** Het aantal Google-reviews blijft onbekend.
  - **Onware teksten blijven staan:** "goedkoper", "€43,50 totaal", "altijd dezelfde dag", "onze garanties". Advies team: **weghalen**. Het risico is misleidende reclame (art. 6:193c BW) en de ACM-regel over voorrijkosten.
  - **Eigenaar is géén hbo-student,** en wil niet met naam en foto op de site. Gevolg: "een HBO IT-student komt bij u thuis" en "u krijgt de naam van de student" kloppen niet. Dat staat op 100+ pagina's. Open.
  - **Diensten die de eigenaar niet doet:** thermostaat, videodeurbel, netwerkkabels, dataherstel van een kapotte schijf en websites. Die gaan van de site (V-7).
  - **Tv blijft op de site.** De eigenaar zei het letterlijk: "tv werk doe ik maar geen reparaties". Tv installeren, aansluiten, instellen en ophangen hoort dus bij het aanbod. Tv-reparatie niet. Dit vervangt het besluit van 21 nov.
  - **Via `computergemakaanhuis.nl` komen geen aanvragen binnen.** Doorsturen met een 301 (V-8).
  - **Het totaal van €56 gaat weg van `/tarieven`.** Advies team: laten staan (ACM).
  - **Geen analyse** van de Ads-wijzigingen van 1 en 9 nov.
- **2026-12-06** Twee nieuwe responsive advertenties zonder prijs in Student aan huis en Computerhulp aan huis; de zwakste oude is gepauzeerd. Eigenaar akkoord. Meten: keuring en sterkte rond 8 dec, conversieratio over 4 weken.
- **2026-12-06** Geen prijzen in advertentieteksten. Eigenaar. Advies: prima, maar zet de prijs dan wel bovenaan op de pagina.
- **2026-12-05** 15 campagne-uitsluitingen tegen reparatietermen, en twee dubbele zoekwoorden gepauzeerd. Eigenaar akkoord. Meten: zoektermrapport rond 8 dec.
- **2026-12-05** Advertentieschema: elke dag 07-13 1,15 | 13-17 0,65 | 17-20 1,15 | 20-21 0,70 | 21-22 1,10 | 22-24 0,50; nacht uit. Eigenaar akkoord. Meten rond 12 dec en daarna per 4 weken.
- **2026-11-27** Alle zoekwoorden op exact match.
- **2026-11-25** Geen reparaties. Eigenaar.
- **2026-11-21** TV-groep in Ads gepauzeerd (eigenaar wil geen TV, ondanks CPA €13,74). **Achterhaald op 6 dec:** tv-werk doet hij wel, alleen geen reparatie.
- **2026-11-16** Terugbelformulier weg en e-mail verplicht. Eigenaar. Kijk bij open besluit 1.
- **2026-11-12** Prijs uit de hero, 30-dagengarantie weg. Eigenaar. Kijk bij open besluit 1.

Oudere besluiten staan in de commitgeschiedenis (`git log`) en in `docs/audits/`.
