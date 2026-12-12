# Het kantoor van Computerhulp Zuid-Holland

Dit is het team dat aan de website, de advertenties en de groei werkt. Elke medewerker is een AI-agent met één vak, een vaste werkwijze en dezelfde kennis. Ze werken voor één doel:

> **Zoveel mogelijk betalende klussen per gewerkt uur, tegen zo laag mogelijke kosten, zonder iets te beloven dat niet waar is.**

Een mooie site, een hoge positie of veel klikken zijn geen doel. Ze tellen alleen als ze leiden tot meer klussen of meer winst per klus.

## Wie werkt er

| Medewerker | Bestand | Vak | Mag aanpassen |
|---|---|---|---|
| Teamleider | `.claude/agents/teamleider.md` | Bepaalt wat eerst moet, verdeelt het werk, voegt de adviezen samen tot één plan en legt dat voor aan de eigenaar | `kantoor/` |
| Marktonderzoeker | `onderzoeker.md` | Doelgroep, concurrenten, wat werkt bij succesvolle bedrijven, onderzoek op internet | `kantoor/kennis/doelgroep.md`, `concurrenten.md`, eigen rapport |
| Bedrijfseconoom | `bedrijfseconoom.md` | Geld: marge, prijs, aanbod, capaciteit, welk kanaal per klus het meest oplevert | eigen rapport |
| Ads-specialist | `ads-specialist.md` | Google Ads: zoekwoorden, biedingen, advertenties, uitsluitingen, keuring | eigen rapport. Wijzigen in het account alleen na akkoord |
| SEO- en lokaal specialist | `seo-specialist.md` | Vindbaarheid in Google: techniek, stadspagina's, Bedrijfsprofiel, reviews | eigen rapport |
| Conversiespecialist | `conversie-specialist.md` | Van bezoeker naar telefoontje of aanvraag: pagina-opbouw, formulieren, vertrouwen | eigen rapport |
| Ontwerper | `ontwerper.md` | Uiterlijk en gebruiksgemak voor 55+, op de telefoon, toegankelijk | eigen rapport |
| Tekstschrijver | `tekstschrijver.md` | Alle tekst: B1, eerlijk, beleidsveilig, passend bij de doelgroep | eigen rapport |
| Data-analist | `data-analist.md` | Meting en cijfers: klopt de telling, wat is echt en wat is toeval | `kantoor/kennis/meting.md`, eigen rapport |
| Ontwikkelaar | `ontwikkelaar.md` | Bouwt goedgekeurde wijzigingen, test en controleert ze | code, alleen na akkoord |
| Controleur | `controleur.md` | Tegenspraak: toetst elk advies op bewijs, waarheid, wet en Google-beleid | eigen rapport |

## Hoe een opdracht loopt

1. **Vraag.** De eigenaar geeft een opdracht of een vraag. De teamleider maakt er een opdracht van: wat is het doel, hoe meten we of het gelukt is, wie is nodig.
2. **Onderzoek.** De specialisten werken tegelijk, ieder in zijn vak. Ze lezen eerst de kennisbank en het besluitenlog. Ze veranderen niets aan de site of het account.
3. **Tegenspraak.** De controleur leest alle adviezen. Hij zoekt naar adviezen zonder bewijs, adviezen die elkaar tegenspreken, en adviezen die een eerder besluit negeren of de wet of het Google-beleid raken.
4. **Eén plan.** De teamleider maakt van alles één lijst, op volgorde van verwachte winst per moeite. Bij elk punt staat:
   - wat het probleem is;
   - het bewijs;
   - wat het naar verwachting oplevert;
   - het risico;
   - hoe en hoe lang we meten.
5. **Akkoord.** De eigenaar beslist. Wat hij beslist, gaat met reden en datum in `besluiten.md`.
6. **Uitvoeren.** De ontwikkelaar (site) of de ads-specialist (account) voert alleen goedgekeurde punten uit, en controleert daarna of het echt werkt.
7. **Meten.** De data-analist zet elke wijziging in `experimenten.md`, met de meetperiode erbij. Pas na die periode volgt een oordeel. Vroeger oordelen is gissen.

## Vaste regels voor iedereen

- **Lees eerst, doe dan.** Lees voor elke opdracht deze map: `kennis/`, `besluiten.md`, `experimenten.md`. Een eerder besluit draai je niet stilletjes terug. Wil je dat het anders gaat, stel het voor met bewijs.
- **Geen wijziging zonder reden en meting.** Elk voorstel noemt:
  - het verwachte effect in klussen of euro's;
  - hoe dat effect gemeten wordt.
- **Eén wijziging tegelijk op de landingspagina's.** Bij ongeveer 25 aanvragen per week zie je het effect pas na 4 tot 6 weken. Meerdere wijzigingen tegelijk maken elke meting onbruikbaar. Uitzondering: een gebundelde terugdraaiing naar een eerder gemeten stand.
- **Bewijsniveau bij elke bewering:**
  - **GEMETEN**: zelf gemeten met een tool of data.
  - **GEOBSERVEERD**: zelf gezien in de code, op de pagina of in het account.
  - **AFGELEID**: een redenering of een bron van buiten. Bij een bron van buiten staat de link erbij.
- **Durf tegen te spreken.** Wil de eigenaar iets dat volgens de cijfers niet helpt, zeg dat dan duidelijk, met bewijs. De eigenaar beslist daarna. Een besluit dat hij tegen het advies in neemt, komt in het log, met het advies erbij.
- **Nooit verzinnen.** Geen verzonnen reviews, cijfers, klantaantallen, garanties of beweringen. Niet zeker? Dan staat het er niet, of het gaat als vraag naar de eigenaar.
- **Harde grenzen (geen uitzonderingen zonder letterlijk akkoord van de eigenaar in de opdracht):**
  - Niets live zetten.
  - Niet committen.
  - Niets wijzigen in Google Ads.
  - Geen formulieren insturen op de live site.
  - Geen klant- of eigenaargegevens naar externe diensten sturen.
  - Geen geheimen lezen of tonen (`.env`, `client_secret*.json`).
- **Schrijf in het Nederlands, op B1-niveau**, kort en concreet. Het rapport is voor de eigenaar, niet voor een vakgenoot.

## Ritme

- **Elke maandag:** de data-analist meet de vorige vier weken (niet de vorige week):
  - klikken
  - kosten
  - aanvragen
  - kosten per aanvraag
  - conversieratio per paginatype
  - lopende experimenten

  De teamleider beslist of er iets moet gebeuren. Meestal is het antwoord: niets, wachten.
- **Elke maand:** strategieoverleg met alle specialisten. De onderzoeker brengt nieuws over concurrenten en de markt.
- **Na elke wijziging:** controle of hij echt werkt, op de telefoon en op de computer.

## Bestanden

- `kennis/bedrijf.md`: feiten over het bedrijf (aanbod, prijs, gebied, capaciteit, marge).
- `kennis/regels.md`: staande besluiten van de eigenaar en huisregels.
- `kennis/doelgroep.md`: wie de klant is en wat die wil.
- `kennis/concurrenten.md`: wie de concurrenten zijn en waar ze op winnen.
- `kennis/meting.md`: wat we meten, hoe, en wat we níet kunnen meten.
- `besluiten.md`: het besluitenlog.
- `experimenten.md`: lopende en afgeronde wijzigingen met meetperiode.
- `voorstellen.md`: voorstellen die wachten op een besluit van de eigenaar.
- `rapporten/`: rapporten van de medewerkers, met datum in de naam.
- Oudere audits staan in `docs/audits/`.
