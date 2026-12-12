# Experimenten en lopende wijzigingen

Een wijziging staat hier vanaf de dag dat hij live gaat. Pas na de meetperiode volgt een oordeel.

| Start | Wat | Waar | Meetmaat | Meetperiode | Oordeel op | Uitkomst |
|---|---|---|---|---|---|---|
| 2026-12-06 | TV-groep weer aan, met 3 zoekwoorden aan, 2 nieuw EXACT en groepsuitsluitingen kapot/defect/storing/"geen beeld"; tv-reparatie blijft uit | Ads: groep 200193799415 | aanvragen, CPA en zoektermen van de groep; geen tv-reparatietermen | 4 weken | 2027-01-03 (zoektermen rond 2026-12-09). **Beoordeel TV los.** Haal de groep uit de beoordeling van het schema en van V-10 | |
| 2026-12-06 | Lijst A: 7 nieuwe EXACT-zoekwoorden (plus "computer laten maken"), 5 advertenties aan, 5 ruilen (afgekeurd uit, goedgekeurd aan) | Ads: Student aan huis, Computerhulp aan huis, Computerhulp Den Haag, 10 Computerhulp-stadsgroepen | keuring van de nieuwe zoekwoorden en van de aangezette advertenties; klikken en conversies per nieuw zoekwoord | 4 weken | keuring rond 2026-12-09, oordeel 2027-01-03 | |
| (eigenaar dient zelf in, vanaf 2026-12-06) | Bezwaar bij 3 afgekeurde advertenties: Gouda 825379838334, Spijkenisse 829340236455, Zoetermeer 823409576283. Let op: Google neemt de hele groep mee, dus in Gouda ook 829340223978 | Ads: Google-beleid | uitslag van het bezwaar | 2-5 werkdagen na indienen | indienen + 5 werkdagen; daarna pas beslissen over de rest | |
| 2026-12-06 | Nieuwe RSA's zonder prijs; zwakste oude gepauzeerd | Ads: Student aan huis (833928305417), Computerhulp aan huis (833794323756) | keuring, sterkte, CTR, CVR van de groep | 4 weken | 2027-01-03 (keuring al op 2026-12-08) | |
| 2026-12-05 | 15 uitsluitingen tegen reparatie | Ads campagne 24221410009 | aandeel reparatietermen in zoektermen, CVR | 4 weken | 2027-01-02 (eerste blik 2026-12-08) | |
| 2026-12-05 | Nieuw advertentieschema | Ads campagne | CPA per dagdeel | 4 weken | 2027-01-02 | |
| 2026-12-06 23:04 (live, `b1f4675`) | V-10: afspraakformulier terug naar één scherm (7 verplichte velden, zoals `f9ee821`); `afspraak_stap1` en de mail "NIET AFGEMAAKT" vervallen | `components/AfspraakForm.tsx` | formulieren vanaf de computer (Ads, apparaat) + mailbox; 7-9 dec niet meetellen; TV-groep apart | 4 weken | 2027-01-03 | |
| 2026-12-07 00:58 (live, `70f4245`) | Uitzondering op de bevriezing (akkoord eigenaar): onware zinnen geschrapt (/tarieven "€43,50 totaal", "altijd dezelfde dag", "naam van de student", "Onze HBO-student" → "Uw computerhulp", "Ons team", "Onze garanties"); cookiemelding op de telefoon pas na de eerste scroll | /tarieven, /afspraak-maken, /student-aan-huis + studentsteden, /afspraak-bevestiging, /over-ons, CookieConsent | **meetbreuk:** de cookiemelding verandert mogelijk het aandeel toestemming (GA4 ziet minder, Ads pingt cookieloos door). Noem dit bij de beoordeling van V-10 op 7 jan | | | |
| 2026-12-06 23:04 (live, `b1f4675`) | Reviewblok wit i.p.v. donkerblauw; 3 nieuwe Trustpilot-reviews | TestimonialsSection, `lib/testimonials.ts` | geen eigen meetdoel; gaat mee met V-10 | | | |
| 2026-12-06 23:04 (live, `b1f4675`) | V-7: thermostaat, videodeurbel, netwerkkabels, kapotte schijf, website laten maken weg (308 naar /diensten); totaal €56 weg van /tarieven | dienstpagina's, /tarieven, ServicesSection (alleen /diensten) | geen conversiedoel; minder weigergesprekken | | | |
| 2026-12-12 (lokaal, nog niet live) | Snelheidsclaim vervangen door "vaak op dezelfde dag of de volgende dag, met flexibele afspraken" op alle pagina's, incl. bevroren landingspagina's; annuleringsbedrag €43,50 weg; "lost het op" en "altijd HBO-student" weg; Engelse aria-labels header NL; ACM-zin op /tarieven | alle pagina's, lib/cityContent.ts, api/afspraak | **meetbreuk:** de snelheidsclaim verandert op de bevroren landingspagina's. Lees voor en na dit mee | 4 weken na livegang | na livegang + 4 weken | |
| 2026-12-13 (lokaal, nog niet live) | Sterren "4,8 · Uitstekend op Trustpilot (53 beoordelingen)" terug boven de knoppen (besluit 5 dec omgedraaid); voordeel-pil "Vaak vandaag of morgen geholpen" op landingspagina's; lange zin in zichtbare tekst vervangen; teller reviews op telefoon weg | Hero (15 pagina's), hero-pills, CityPageTemplate, TestimonialsCarousel | **meetbreuk:** sterren en pil raken de bevroren landingspagina's en het formulier. Vergelijk voor en na met dat in gedachten | 4 weken na livegang | na livegang + 4 weken | |
| 2026-12-13 (lokaal, nog niet live) | Ontwerpfixes: koptekst (logo, "Bel" op telefoon, belknop vóór op computer), pillen één/twee kolommen, één kopstijl, tikdoelen 44 px, contactmarge, honeypot verborgen | Header, Hero, hero-pills, Breadcrumb, contact, dienstpagina's, AfspraakForm | **meetbreuk:** koptekst en hero raken de bevroren landingspagina's en het formulier. Vergelijk voor en na met dat in gedachten | 4 weken na livegang | na livegang + 4 weken | |
| 2026-12-13 (lokaal, nog niet live) | Volgorde: prijs en reviews direct na Diensten op landingspagina's; /tarieven €56-zin in eerste scherm, belknop na prijsblok, KvK in prijsblok; /contact belknop boven de vouw. Uitzondering op de bevriezing door de eigenaar (13 dec) | stadspagina's, student-aan-huis, computerhulp-aan-huis, senioren, /tarieven, /contact | **meetbreuk:** de volgorde van de landingspagina's verandert. Bundel met de rest van 13 dec en lees voor en na mee | 4 weken na livegang | na livegang + 4 weken | |
| 2026-12-05 | Woordafbreking op de telefoon (4ec3361) | site | geen conversiedoel, alleen kwaliteit | | | |

## Bevriezing
**Actief van 2026-12-06 (livegang V-10) tot en met 2027-01-03.** In die periode geldt:
- geen andere wijzigingen aan de landingspagina's (`/student-aan-huis*`, `/computerhulp-aan-huis*`, het afspraakformulier);
- ook niet aan de gedeelde componenten die daarop staan:
  - Header, StickyMobileBar, Footer;
  - Hero, ServicesSection, PricingSection, ComfortSection, HowItWorks;
  - CookieBanner/CookieConsent, AfspraakForm;
  - de teksten in `lib/constants.ts`, `lib/testimonials.ts` en `lib/cityContent.ts`.

**Uitzonderingen:**
- een fout die bezoekers tegenhoudt;
- het **schrappen** van een onware zin, als de eigenaar daar akkoord op geeft. Er komt dan niets nieuws bij.

**Meetbreuken.** Vermeld deze bij elke vergelijking van voor en na:
- **12 nov:** `ads_data_redaction` aan;
- **24 nov:** `ads_data_redaction` uit;
- **4 dec:** `ClickIdKeeper` en de neutrale cookiemelding. Sindsdien telt Ads meer formulieren mee, dus een stijging na 4 dec kan deels door de meting komen.

Gebruik de mailbox van de eigenaar als eerlijke maat.
