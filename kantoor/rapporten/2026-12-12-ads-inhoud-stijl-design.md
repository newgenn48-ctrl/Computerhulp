# Ads: inhoud, stijl en design (ads-specialist, 12 dec 2026)

Opdracht van de eigenaar: analyseer de inhoud, stijl en het design van de advertenties en schrijf voorstellen. **Niets in het account gewijzigd.** Geen bevestigingstoken gebruikt. Oude rapporten niet als bron gebruikt; alle teksten en cijfers zijn op 11 dec 2026 opnieuw opgehaald.

Bronlabels: GEMETEN (Windsor, periode en id), GEOBSERVEERD (bron of link), AFGELEID (redenering).

---

## 0. Samenvatting

1. **De campagne staat gepauzeerd** (GEMETEN: `campaign_status` = PAUSED, campagne 24221410009). De advertentiegroepen staan wel op ENABLED. Dat betekent: niets loopt nu, maar bij aanzetten draait alles direct. De advertenties zelf staan voor 265 van de 300 (ENABLED).
2. **Het grootste probleem is de categorie, niet de zinnen.** Google beperkt "technische ondersteuning van derden voor consumententechniek", en de beschrijving van deze dienst (hulp bij computers, wifi, printers, e-mail, tablets, telefoons) valt er direct onder. Identieke tekst krijgt daardoor tegengestelde oordelen (zie 3.2). Herschrijven verkleint het risico, maar haalt het niet weg. Dit is een besluit voor de eigenaar (zie 6).
3. **Belofte-problemen in de teksten:** "Prijs vooraf bekend" (2 keer goedgekeurd) gaat tegen de regel "geen prijzen in advertenties". "Vaak nog dezelfde dag" (90 keer) en "Dezelfde student terugvragen" (37 keer) staan niet in de feiten van de eigenaar. "Lost het op" staat 84 keer in beschrijvingen: dat is het woord "oplossen" dat het beleid noemt.
4. **De stadsgroepen zijn structureel te klein voor het uniek-regel.** Elke stad heeft een eigen groep, maar de koppen zijn bijna allemaal dezelfde tekst. Voorstel: samenvoegen in twee hoofdgroepen (zie A-1 en A-2).
5. **Het design van de koppen is slordig:** 504 verschillende koppen in 300 advertenties, een groot deel niet gecontroleerd op lengte en volgorde, en 8 koppen (zoals "Meestal binnen 24 uur") komen in bijna alle advertenties voor.

---

## 1. Beleid (officiële bron, opnieuw gecontroleerd)

**Third-party consumer technical support** (https://support.google.com/adspolicy/answer/13527027?hl=en-GB)

Geciteerd, vertaald in de tekst hieronder waar nodig:
- Definitie: "Technical support by third-party providers for consumer technology products and online services."
- Beperkte diensten (voorbeelden, niet uitputtend): "Online and offline technical support and troubleshooting for consumer tech products and services", met als voorbeelden "data recovery, security, virus removal, booting, Internet connectivity, account recovery, password resets or login support, installations, maintenance", en "hardware repair services, software installations, aggregators and comparison sites for technical support."
- Uitzonderingen: "We allow advertising for the sale of consumer technology" en "We also allow ads by advertisers who provide technical support for businesses exclusively."

**AFGELEID:** de dienst van CHZH (hulp aan huis bij consumententechniek, plus "installeren" van tv en "ophangen") past in de definitie. De uitzondering voor "verkoop van consumententechniek" geldt niet, want er wordt geen apparaat verkocht. Het beleid bepaalt de keuring, niet de zinnen. Wat we wel kunnen doen: woorden vermijden die het beleid noemt (repareren, installeren, technische ondersteuning, storing oplossen, troubleshooting) en eerlijk blijven. Dat geeft geen zekerheid.

**Misrepresentation / Verkeerde voorstelling** (https://support.google.com/adspolicy/answer/6020955)
- "Making inaccurate claims or claims that entice the user with an improbable result" (ook "even if this result is possible"; "as the likely outcome a user can expect is not allowed").
- Prijzen: "create a false or misleading impression of the cost of a product or service"; en "Failure to clearly and conspicuously disclose the payment model or full expense that a user will bear".

**AFGELEID:** "Meestal binnen 24 uur" mag alleen als het waar is (de eigenaar zegt dat "meestal" zo is, dus dat is in orde). "Vaak nog dezelfde dag" en "Dezelfde student terugvragen" hebben geen bron in de feiten.

---

## 2. Huidige stand (GEMETEN, 11 dec 2026)

| Punt | Waarde | Bron |
|---|---|---|
| Campagne 24221410009 | PAUSED | Windsor `campaign_status` |
| Advertentiegroepen | ENABLED, behalve 2 gepauzeerd | Windsor `ad_group_status` |
| Unieke advertenties CHZH | 300 (265 ENABLED, 35 PAUSED) | Windsor `ad_group_ad_status` |
| Keuring (advertenties) | 189 APPROVED, 83 APPROVED_LIMITED, 28 DISAPPROVED | Windsor `policy_summary_approval_status` |
| Ad strength | 90 EXCELLENT, 87 GOOD, 99 AVERAGE, 16 POOR, 8 PENDING | Windsor `ad_strength` |
| Verschillende koppen | 504 (op templateniveau, stad genormaliseerd) | eigen telling |
| Prestaties 12 sep - 11 dec (zoekwoordrijen opgeteld) | kosten €2.372, 161 conversies (incl. klik-op-nummer) | Windsor, campagne 24221410009 |
| Hoofdgroep Student aan huis (en stadsgroepen) | €1.058 kosten, 931 kliks, 85,8 conversies, CPA €12,33 | Windsor, zoekwoordrijen |
| Hoofdgroep Computerhulp (en stadsgroepen) | €833 kosten, 744 kliks, 42,5 conversies, CPA €19,61 | Windsor, zoekwoordrijen |
| TV installatie | €243 kosten, 225 kliks, 20 conversies, CPA €12,15 | Windsor |
| Senioren | €110 kosten, 104 kliks, 4 conversies, CPA €27,43 | Windsor |
| Smartphone en tablet | €47 kosten, 45 kliks, 3 conversies | Windsor |

**Let op:** conversies bevatten "Click to call" (klik op het nummer, geen gesprek). De echte CPA ligt dus hoger (zie `kennis/meting.md`). CPA's op groepsniveau zijn klein-n (1 tot 20 conversies) en geen basis voor een besluit. Toets op 4 weken.

---

## 3. Analyse per advertentie en groep

### 3.1 Inhoud (belofte, zoekwoord, beleid, prijs, toon)

**Prijs in de tekst (regel van de eigenaar):**
- "Prijs vooraf bekend": 2 keer goedgekeurd (GEMETEN, Student aan huis en Computerhulp aan huis-groep). **Strijdig met het besluit van 6 dec.** Weghalen.

**Beloftes die niet in de feiten staan:**
- "Vaak nog dezelfde dag" (90 keer, goedgekeurd). Het besluit van 6 dec schrapte "altijd dezelfde dag" van de site. Deze variant staat nog in de ads. Weghalen of bevestigen door de eigenaar.
- "Dezelfde student terugvragen" (37 keer). Niet in de feiten. Weghalen.
- "7 dagen per week bereikbaar" (88 keer) en "Bel ons, elke dag van 08:00 tot 22:00": kloppen met de feiten (`kennis/bedrijf.md`).
- "Geen verrassingen achteraf" (35 keer) en "Prijs vooraf bekend": te vaag en te dicht bij een prijsbelofte. Weghalen.
- "Betalen achteraf via pin" (77 keer, 13 afgekeurd): klopt met de feiten (pin, contant, Tikkie). Het afkeur-aandeel is wel hoger. Dat ligt aan de context, niet aan de feiten.
- "Uw computer weer vlot" en "Laptop of pc weer in orde": impliceren herstel. Weghalen.

**Woorden uit het beleid:**
- "lost het op" / "lost het bij u thuis op": 84 beschrijvingsvermeldingen (47 + 37), GEMETEN. Dit is oplossen, het beleid noemt dit. Vervangen.
- "installeren": in de "Computerhulp aan huis"-groep en in de tv-groep ("TV installatie aan huis" en "TV ophangen en aansluiten"). Het tv-werk van de eigenaar is installeren, dus dit woord blijft juist het risico. Zie punt 6.
- "Storing": in de groep "TV storing" (ENABLED, 1 advertentie APPROVED): "TV storing? Wij komen langs", "Zenders weg of geen beeld?", "Wij stellen uw tv ... opnieuw in". Dat klinkt als tv-reparatie. De eigenaar wil geen tv-reparatie. **Aanbeveling: deze groep pauzeren of uit de campagne halen, met akkoord van de eigenaar.**
- "Laptop en pc reparatie aan huis": de groep staat op PAUSED, maar 2 advertenties staan nog ENABLED (GEMETEN). Het besluit van 25 nov is "geen reparaties". Aanbeveling: die 2 advertenties ook pauzeren, of de groep verwijderen (met akkoord).

**Zoekwoord-match met pagina (sample, GEOBSERVEERD: `ad_group_ad_ad_final_urls`):**
- Student aan huis-groepen wijzen naar `/student-aan-huis` of `/student-aan-huis-<stad>`. De zoekwoorden ("student aan huis", "studenten computerhulp") passen erbij.
- Computerhulp aan huis-groepen wijzen naar `/computerhulp-aan-huis` of `/computerhulp-aan-huis-<stad>`. Zoekwoorden als "computerhulp aan huis" passen erbij.
- De groep Senioren wijst naar `/diensten/computerhulp-senioren`. De zoekwoorden ("computerhulp aan huis senioren") passen erbij.
- De groep Computercursus aan huis wijst naar `/diensten/computercursus-ouderen`. Die dienst staat in de feiten niet als eigen aanbod. Controleren.
- **Zoekwoorden met "installeren" (ENABLED, GEMETEN):** "computer installeren aan huis" (5 kliks), "laptop installeren" (4), "hulp bij installeren laptop" (gepauzeerd, 9 kliks). Deze zoekwoorden leiden naar advertenties die het beleid raakt. Voorstel: uitsluiten of pauzeren, met akkoord.
- **Zoekwoorden met "reparatie" in de Den Haag-groep:** "computer reparatie den haag" (gepauzeerd, 25 kliks, 5 conversies). Staat al gepauzeerd. Blijven gepauzeerd.

**Toon (55+):**
- De meeste koppen zijn B1 en in gewone taal. Goed.
- Enkele koppen zijn telegrafisch: "Uitleg door een student, thuis", "Student, zonder haast", "Tv-werk aan huis, rustig", "Voor u of uw ouders". Die zijn verstaanbaar, maar kunnen wat klein en onduidelijk lijken op een telefoon. In de voorstellen zijn ze volledige zinnen of korte zinnen gemaakt.
- "Studenten die rustig uitleggen", "Persoonlijke hulp in ...": oké. Geen Engels, geen jargon, behalve "Wifi, printer en e-mail" (duidelijk).

**"HBO-student" en "HBO ICT-student":**
- De eigenaar bevestigt op 11 dec dat de studenten HBO ICT-studenten zijn. Daarom mag "HBO ICT-student" in de voorstellen.
- **Risico van misleiding (aparte zin, zoals gevraagd):** in het bedrijfsbestand staat dat de eigenaar "alle klussen zelf" doet (9 nov), en een besluit van 6 dec noemt "eigenaar is géén hbo-student". Dat zijn de meningen van vóór 11 dec. Zolang de eigenaar het niet expliciet bevestigt voor alle klussen op de site én in de ads, is "student" in een advertentie een belofte die misschien niet klopt. Advies: eerst bevestigen, dan pas gebruiken.

### 3.2 Stijl en consistentie

- **Identieke tekst, tegengestelde oordelen (GEMETEN, `policy_summary_approval_status`):**
  - "Computer, printer, internet, e-mail, tablet of telefoon. Wij komen bij u thuis langs.": 118 goedgekeurd, 33 afgekeurd.
  - "E-mail, tablet en telefoon": 24 goedgekeurd, 22 afgekeurd.
  - "Hulp met computer en tablet": 86 goedgekeurd, 21 afgekeurd.
  - "Computerhulp aan huis Den Haag" (afgekeurd) en "Computerhulp Den Haag" (goedgekeurd): dezelfde dienst, andere uitkomst.
  - Conclusie: de keuring is grotendeels willekeurig voor dezelfde tekst (zoals in `kennis/regels.md`). Daarom zijn de voorstellen zo opgebouwd dat elke kop en beschrijving uniek is.
- **Overlap:** "Meestal binnen 24 uur" staat in 299 van de 300 advertenties (GEMETEN). Dat is één kop die overal hetzelfde is. Zo'n kop kan niet bijdragen aan variatie. Bij de voorstellen vervalt hij.
- **Volgorde van koppen en beschrijvingen is niet gecontroleerd.** Windsor geeft de volgorde van de RSA-koppen niet betrouwbaar terug, dus daar ligt geen oordeel op. Wel GEMETEN: de koppen "Computerhulp Zuid-Holland" en "Student aan huis" komen in veel advertenties voor, en zijn daardoor weinig onderscheidend tussen de groepen.

### 3.3 Design van de advertentie

- **Weergavepaden:** `aan-huis / student`, `aan-huis / computerhulp`, `student / <stad>`, `aan-huis / tv-storing`. Het pad `tv-storing` in een URL zegt tegen de gebruiker "storing" voordat hij klikt. Vervangen door `tv-werk`.
- **Callouts en sitelinks:** niet opgehaald door Windsor (geen veld voor de tekst van de asset). Niet beoordeeld. Zie `kennis/meting.md`, daar staan de callouts als open punt. Dat blijft open.
- **Reden om te klikken (zonder prijs):** de sterkste reden is "student komt bij u thuis" en "geen abonnement". Die staan al in de meeste advertenties. Waar het ontbreekt: de belofte van een afspraak-keuze ("Samen een moment kiezen") en "Bel" (als belknop in de extensie).
- **Advertentie-sterkte:** 16 advertenties POOR, 8 PENDING. De POOR-advertenties zitten vooral in de senioren- en de Den Haag-groep. Bij de voorstellen krijgen die elk 8 tot 15 koppen.

---

## 4. Voorstellen (A-nummers)

**Regels die elk voorstel volgt:**
- Koppen max 30 tekens, beschrijvingen max 90 tekens (gecontroleerd per stad met de hoogste stadsnaam).
- Geen prijs, geen repareren/installeren/technische ondersteuning/storing/oplossen/troubleshooting (gecontroleerd met een woordlijst).
- Elke kop en beschrijving komt niet voor in de bestaande advertenties (gecontroleerd met exacte tekst, stad ingevuld) en niet dubbel tussen de voorstellen.
- Maximaal 3 actieve RSA's per groep: het voorstel is één RSA per groep.

### A-1: Student aan huis (hoofdgroep, en samenvoegen van de stadsgroepen)

**Probleem:** de stadsgroepen kunnen niet genoeg unieke koppen dragen. Samenvoegen is nodig om het uniek-regel te halen.

**Voorstel:** één hoofdgroep "Student aan huis regio" met onderstaande set. De stadsgroepen worden geen actieve groepen meer; dat is een besluit (zie 6).

| | Nu (Student aan huis hoofdgroep) | Voorstel A-1 |
|---|---|---|
| Koppen | 15 (o.a. "Prijs vooraf bekend", "Meestal binnen 24 uur", "Betalen pas achteraf") | 15 unieke koppen, zie onder |
| Beschrijvingen | 4 (o.a. "Bel ons, elke dag", "Meestal binnen 24 uur") | 4 unieke beschrijvingen |
| Landingspagina | `/student-aan-huis` | `/student-aan-huis` |
| Zoekwoorden | "student aan huis" (exact, 375 kliks), "studentaanhuis", "student aan huis computerhulp", "hulp bij computerproblemen door studenten" | dezelfde |

Koppen (alle ≤30 tekens): "Student thuis bij u langs" / "Studenten die rustig uitleggen" / "Student komt rustig uitleggen" / "Student, zonder haast" / "HBO ICT-student bij u thuis" (zie risico) / "Student thuis, gewone taal" / "Rustig uitgelegd, een student" / "Student legt het rustig uit" / "Vraag een student aan huis" / "Student aan huis, geen winkel" / "Studenten, geen abonnement" / "Uitleg door een student, thuis" / "Student, 8 tot 22 uur" / "Student, ook in het weekend" / "Student thuis, in uw tempo"

Beschrijvingen: "Een geduldige student komt bij u thuis en legt rustig uit." / "U betaalt pas achteraf, met pin, contant of Tikkie. Geen abonnement." / "Bel 085-8002006 of vraag online een afspraak aan, ook in het weekend." / "Uitleg in gewone taal, zonder haast. Meestal binnen 24 uur bij u thuis."

**Effect:** GEMETEN bij de hoofdgroep: 57 conversies in 90 dagen (incl. klik-op-nummer). Verwacht effect: geen groei in aanvragen, wel minder uitval door keuring (AFGELEID). Meten: keuring en CVR, 4 weken.

### A-2: Student aan huis per stad (stadsgroepen, als ze blijven bestaan)

**Probleem:** een stadsgroep kan maar twee unieke koppen dragen (de stadsnaam moet erin, en lange namen passen niet). Het minimum van 8 kan niet bereikt worden zonder de samenvoeging van A-1.

| | Nu | Voorstel A-2 |
|---|---|---|
| Koppen | 8 tot 15, bijna alle identiek aan andere steden | 2 koppen per stad: "Student {stad}" en "PC-hulp {stad}" |
| Beschrijvingen | 4, o.a. "Meestal binnen 24 uur bij u thuis in {stad}" (39 identiek) | 3: "Een geduldige HBO ICT-student komt bij u thuis in {stad}." / "U betaalt pas achteraf. Geen abonnement in {stad}." / "Bel 085-8002006 voor {stad}. Uitleg in gewone taal, zonder haast." |

Controle: "Student {stad}" en "PC-hulp {stad}" passen voor alle 51 steden binnen 30 tekens (grootste: "Capelle aan den IJssel" en "Krimpen aan den IJssel", 22 tekens). Beschrijvingen: bij de langste steden kan een regel boven 90 komen; de ontwikkelaar of ads-specialist controleert dat bij het bouwen.

**Advies:** als de eigenaar de stadsgroepen niet wil samenvoegen, dan geldt dit voorstel, met de kanttekening dat het minimum van 8 koppen niet gehaald wordt.

### A-3: Computerhulp aan huis (hoofdgroep)

| | Nu | Voorstel A-3 |
|---|---|---|
| Koppen | 15 (o.a. "Prijs vooraf bekend", "Betalen pas achteraf", "Probleem met uw computer?", "Computerhulp Zuid-Holland") | 15 unieke koppen: "Computerhulp bij u thuis" / "Wifi, printer en e-mail" / "Rustig uitgelegd bij u thuis" / "Persoonlijke hulp, dichtbij" / "Hulp met pc en laptop" / "Hulp met tablet thuis" / "Thuis uitgelegd, gewone taal" / "Geen winkel, u blijft thuis" / "U bepaalt het tempo" / "Zonder haast, in uw tempo" / "Bereikbaar van 8 tot 22 uur" / "Ook op zaterdag en zondag" / "Samen een moment kiezen" / "Bel vandaag voor een afspraak" / "Uw computer, bij u thuis" |
| Beschrijvingen | 4 (o.a. "Laptop, pc, wifi, printer of e-mail", afgekeurd in Den Haag) | "Een geduldige HBO ICT-student komt bij u thuis en legt rustig uit." / "Geen abonnement en geen jaarbijdrage. U betaalt pas achteraf, met pin of contant." / "Bel 085-8002006, elke dag van 8 tot 22 uur, ook in het weekend." / "Meestal binnen 24 uur bij u thuis in heel Zuid-Holland. Vraag vandaag een afspraak aan." |
| Landingspagina | `/computerhulp-aan-huis` | dezelfde |

**Let op:** "Wifi, printer en e-mail" en "Hulp met pc en laptop" zijn de koppen die het meest in het beleid lijken te vallen. Dat is een keuze: kleiner risico, maar niet nul (zie 6).

**Effect:** groep heeft 9 conversies in 90 dagen (GEMETEN). Verwacht effect: minder afkeuringen in de groep (AFGELEID). Meten: keuring, CTR en CVR, 4 weken.

### A-4: Senioren

| | Nu | Voorstel A-4 |
|---|---|---|
| Koppen | 15, o.a. "Computerhulp voor senioren", "Geduldige student aan huis", "Ook voor uw ouders" | 8 unieke koppen: "Computerhulp voor ouderen" / "Ouderen helpen, rustig tempo" / "Geduldig uitgelegd thuis" / "Voor u of uw ouders" / "Zonder haast, aan tafel" / "Uitleg in gewone taal, thuis" / "Computerles bij u thuis" / "Uw ouders thuis geholpen" |
| Beschrijvingen | 4 | "Een geduldige HBO ICT-student komt bij u thuis en neemt de tijd voor u." / "Geen abonnement. U betaalt pas achteraf, met pin, contant of Tikkie." / "Ook voor uw vader of moeder: u regelt de afspraak, wij komen langs." / "Bel 085-8002006, elke dag van 8 tot 22 uur. Uitleg in gewone taal." |
| Landingspagina | `/diensten/computerhulp-senioren` | dezelfde |

**Let op:** de groep kostte €110 voor 4 conversies in 90 dagen (GEMETEN), CPA €27,43. Dat is het slechtste van de hoofdgroepen. Zoekwoord "computerhulp senioren" (gepauzeerd) en "computerhulp aan huis senioren" (goedgekeurd) zijn bruikbaar. "Computercursus aan huis" is een andere dienst; niet mengen.

**Effect:** verwacht effect op CPA onzeker (klein n). Meten: 4 weken, CTR en CVR.

### A-5: TV-werk (installeren, ophangen, instellen; geen reparatie)

| | Nu | Voorstel A-5 |
|---|---|---|
| Groepen | "TV installatie" (5 advertenties, 2 ENABLED) en "TV storing" (1 advertentie, ENABLED) | "TV installatie": alleen tv-werk |
| Koppen | "TV storing? Wij komen langs", "Zenders weg of geen beeld?", "TV monteur aan huis", "TV ophangen en aansluiten" (identiek) | 8 koppen: "TV ophangen bij u thuis" / "TV instellen bij u thuis" / "Televisie thuis ingesteld" / "Soundbar aansluiten thuis" / "Tv-werk aan huis, rustig" / "Televisie thuis aansluiten" / "TV en streaming instellen" / "Tv ophangen, ook in weekend" |
| Beschrijvingen | "Zenders weg of geen beeld" en "opnieuw instellen" (storing) | "Wij komen bij u thuis om uw tv op te hangen, aan te sluiten en in te stellen." / "U betaalt pas achteraf. Meestal binnen 24 uur bij u thuis, ook in het weekend." / "Wij hangen uw tv op, sluiten aan en stellen in. Rustig uitgelegd, zonder haast." / "Geen abonnement. Bel 085-8002006 of vraag vandaag nog een afspraak aan." |
| Landingspagina | `/diensten/tv-installatie` | dezelfde |

**Let op:** de tv-groep is in de feiten toegestaan (tv-werk, bevestigd 6 dec). "Installeren" en "ophangen" zijn wel woorden uit het beleid (zie 1). Dit is het grootste risico van de tv-groep. "TV storing" (1 advertentie) wordt gepauzeerd als dit voorstel akkoord is.

**Effect:** groep had €243 kosten, 20 conversies (incl. klik-op-nummer), CPA €12,15 (GEMETEN, 90 dagen). Dat is de sterkste groep per conversie. Oppassen: de groep ziet "conversie" bij klik-op-nummer, en de tv-advertenties concurreren met Uw TV Monteur (zie memory). Meten: keuring, 4 weken.

### A-6: Smartphone en tablet

| | Nu | Voorstel A-6 |
|---|---|---|
| Koppen | 8 advertenties, o.a. "Smartphone hulp aan huis", "Telefoon of tablet hulp thuis", "Apps, foto's en WhatsApp". Groep heeft 1 afgekeurde advertentie met THIRD_PARTY_CONSUMER_TECHNICAL_SUPPORT (GEMETEN, `policy_summary`) | 8 unieke koppen: "Telefoon thuis uitgelegd" / "Apps en foto's op de telefoon" / "WhatsApp rustig uitgelegd" / "Tablet thuis uitgelegd" / "Smartphone bij u thuis" / "Telefoon of tablet thuis" / "Foto's op uw telefoon" / "Hulp met uw telefoon thuis" |
| Beschrijvingen | 4 | "Een HBO ICT-student komt bij u thuis en legt apps en foto's rustig uit." / "Geen abonnement en geen jaarbijdrage. U betaalt pas achteraf, met pin." / "Bel 085-8002006, elke dag van 8 tot 22 uur, of vraag online een afspraak aan." / "Uitleg in gewone taal, zonder haast, op uw eigen telefoon of tablet." |
| Landingspagina | `/diensten/smartphone-hulp-aan-huis` | dezelfde |

**Let op:** "Hulp bij mobiele telefoon" en "hulp bij telefoon problemen" zijn de goede zoekwoorden (GEMETEN: 18 en 7 kliks). Het zoekwoord "hulp bij installeren laptop" (gepauzeerd) moet weg uit de groep.

**Effect:** €47 kosten, 3 conversies (GEMETEN, 90 dagen). Te klein om te beoordelen. Meten: keuring, 4 weken.

---

## 5. Meting

- Eerste controle: 15 dec 2026 (keuring van de nieuwe advertenties, na akkoord en bouwen).
- Oordeel: na 4 weken, dus rond 12 jan 2027, op keuring, CTR en CVR per groep. Het aantal conversies per groep is te klein voor een CPA-oordeel.
- Vergelijking: dezelfde lengte periode vóór de wijziging. Eerste 3 dagen niet meerekenen.
- Let op de meetbreuken uit `kennis/meting.md`: 12-24 nov (redaction), 4 dec (ClickIdKeeper). Vermeld die bij elke vergelijking.
- Eén wijziging tegelijk op de landingspagina's. De voorstellen raken alleen de advertenties, niet de pagina's.

---

## 6. Vragen voor de eigenaar (ja/nee)

1. **Samenvoegen:** mogen we de 51 stadsgroepen per type (student, computerhulp) samenvoegen tot twee hoofdgroepen (A-1 en A-3), zodat de koppen uniek kunnen zijn? Ja/nee.
2. **Prijs vooraf bekend:** mag die weg uit de advertenties? (Strijdig met het besluit van 6 dec.) Ja/nee.
3. **"Vaak nog dezelfde dag" en "Dezelfde student terugvragen":** weghalen? Of is één van beide waar? Ja/nee.
4. **HBO ICT-student:** bevestigt de eigenaar dat alle klussen door HBO ICT-studenten worden gedaan, en dat de eigenaar zelf geen klus doet? Zolang dat niet vast staat, zijn de voorstellen met "HBO ICT-student" een misleidingsrisico. Ja/nee op de zin "HBO ICT-student bij u thuis" (A-1) en "Een geduldige HBO ICT-student" (A-3, A-4, A-6).
5. **TV storing en reparatiegroep:** de groep "TV storing" (1 advertentie) en de 2 ENABLED advertenties in "Laptop en pc reparatie aan huis" pauzeren of verwijderen? Ja/nee.
6. **Beleid:** accepteert de eigenaar dat deze dienst onder "Third-party consumer technical support" valt, en dat herschrijven het risico verkleint maar niet weghaalt? Als de eigenaar de keuring wil zekerstellen, is de enige echte keuze de dienst zo beschrijven dat die er niet onder valt (bijvoorbeeld alleen "uitleg en lessen"). Dat is een aanbod-besluit en geen advertentie-besluit. Ja/nee om dit verder uit te werken met de tekstschrijver en de teamleider.
7. **Akkoord uitvoeren:** pas na akkoord van de eigenaar in de opdracht. Niets is in dit rapport uitgevoerd.

---

## 7. Beperkingen van dit rapport

- Callouts en sitelinks zijn niet opgehaald (Windsor levert de tekst niet). Niet beoordeeld.
- Het beleid is opnieuw gecontroleerd op de officiële bron, maar de handhaving (wanneer keurt Google af) is niet te voorspellen: de eigenaar en de eerdere data laten een willekeurig patroon zien.
- Conversies bevatten klik-op-nummer; CPA's per groep zijn klein-n.
- De voorstellen zijn tekst. Ze zijn niet gecontroleerd in Google Ads zelf (de keuring komt pas na het bouwen).
- Geen wijzigingen gedaan. Geen bevestigingstoken gebruikt. Geen bezwaar ingediend.
