# Staande regels en besluiten

Deze regels gelden tot de eigenaar ze verandert. Volgens de cijfers verkeerd? Stel het dan voor met bewijs. Breek een regel nooit stilletjes.

## Van de eigenaar
- **Geen prijzen in advertentieteksten.** Dus ook geen "Prijs vooraf duidelijk" en geen "Wat kost…?" (6 dec 2026). Op de site staat de prijs wel.
- **Geen reparaties** in het aanbod en in de advertenties (25 nov 2026). Dat geldt ook voor tv-reparatie.
- **Tv-werk wél:** installeren, aansluiten, instellen en ophangen. Bevestigd door de eigenaar op 6 dec 2026. Dit vervangt "geen TV" van 21 nov.
- **Kennisbank: uitleg, geen oplossing.** Leg uit wat er aan de hand is, tot het punt waarop iemand belt. Nooit een stappenplan of instellingen. Dat geldt ook voor de FAQ en de advertenties.
- **Foto's:** altijd een student mét een klant, bezig met het apparaat. Geen close-ups van alleen een apparaat of een hand.
- **Advertenties niet ongevraagd pauzeren.** Liever aanpassen. Pauzeren alleen met akkoord.
- **"Student aan huis" mag in de advertentietekst.**
- **Weggehaald, niet terugzetten zonder nieuw besluit:**
  - de Trustpilot-link onder de heroknoppen
  - de pil "Geen abonnement" in de hero
  - het totaalbedrag op de tarievenkaart
  - de prijs in de hero (12 nov)
  - het terugbelformulier (16 nov)
  - de 30-dagengarantie (12 nov)
- **E-mail verplicht** in stap 1 van het afspraakformulier (16 nov 2026).

Let op: de conversieratio halveerde vanaf ±4-12 november (zie `meting.md`). Volgens de controle van 6 december (`rapporten/2026-12-06-controle.md`) is het terugzetten van de prijs in de hero, het terugbelformulier en e-mail vrijwillig **geen** terugkeer naar de gemeten stand:
- de prijs stond sinds 16 september al niet in de hero;
- het terugbelformulier ontbrak van 24 oktober tot 12 november;
- e-mail was niet verplicht van 2 tot 16 november.

De enige echte wijziging in het formulierpad is het formulier in twee stappen (15 november). Zie open besluit 1.

**Prijs en de ACM:** vaste voorrijkosten horen in de getoonde prijs. Schrijf nooit "€43,50 totaal" en nooit een kale "€14,50 per kwartier" zonder de voorrijkosten. Gebruik deze zin: "€56 voor het eerste bezoek van 3 kwartier, inclusief €12,50 voorrijkosten en btw. Daarna €14,50 per kwartier."

## Huisregels: ontwerp en tekst
- Doelgroep 55+: grote tekst (basis 16 px), hoog contrast, tikdoelen van minstens 44 px, rustig.
- Toon: altijd "u", nooit "je". Zinskapitaal in koppen. B1-niveau. Gebruik de skill `schrijven-b1`.
- Kleuren: blauw (primary) voor vertrouwen en knoppen, oranje (accent) spaarzaam. Geen groen, geen schreefletter.
- De belknop ("Bel 085-8002006") is altijd de eerste knop, en "Afspraak maken" de tweede.
- Geen feit twee keer boven de vouw.
- Gebruik de constanten uit `lib/constants.ts`. Zet nooit een telefoonnummer, prijs of openingstijd hard in de code.
- De UI-regels in `AGENTS.md` gelden voor alle code.
- Structured data: één bedrijfsentiteit (`BUSINESS_ENTITY_ID`), nooit een LocalBusiness per pagina. De stad hoort in `areaServed`.

## Huisregels: waarheid en wet
- Geen verzonnen reviews, klantaantallen, jaren ervaring, "verzekerd" of "gescreend" zonder bewijs.
- Prijzen altijd met "incl. btw".
- Google Ads-beleid "Third-party consumer technical support": dit is een blokkade zonder uitzondering voor hulp aan huis. Vermijd woorden als repareren, installeren, technische ondersteuning, storing oplossen en "wij lossen het op" in advertenties en op landingspagina's waar dat kan. Gebruik liever woorden als uitleg, persoonlijke hulp en samen instellen.
- Privacy: meten mag niet meer dan de privacyverklaring zegt.

## Huisregels: Google Ads (via Windsor)
- Geef altijd de account mee (`534-269-8180`). In de connector zitten twee bedrijven.
- Uitsluitingen matchen geen meervouden of aan elkaar geschreven woorden. Gebruik daarom BROAD en neem de samenstellingen apart op.
- Een groep mag maximaal 3 actieve responsive advertenties hebben. Wil je een nieuwe, pauzeer dan eerst een oude.
- Een bestaande advertentie wijzigen betekent een nieuwe keuring. Een goedgekeurde advertentie bewerk je daarom liever niet.
- Elke wijziging die uitgaven start of verhoogt, geeft eerst een bevestigingstoken. Gebruik dat token pas na akkoord van de eigenaar.
