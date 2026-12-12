# Ads en meting, 1 september t/m 5 december 2026

Opgesteld door de hoofdsessie, in de rol van ads-specialist en data-analist, op 6 dec 2026. Bron: Windsor `google_ads`, account 534-269-8180.

## Trechter
Zie `kantoor/kennis/meting.md`, tabel "Basislijn".
- **Vóór 9 nov:** conversieratio 8,9%.
- **Vanaf 9 nov:** conversieratio 3,9-4,6%. Samen is z ≈ -4.
- **Verkeer:** klikken per week (±150-230), klikprijs (€1-1,25) en CTR (12-14%) bleven gelijk.
- **Oordeel:** de ads leveren hetzelfde verkeer. Het verschil zit na de klik. (GEMETEN)

## Conversies per soort (Ads)

| Maand | Formulier ("bevestiging") | Beltik |
|---|---|---|
| september | ±21 | ±49 |
| oktober | ±23 | ±32 |
| november | ±24 | ±24 |

De beltikken dalen al sinds september. Formulieren en beltikken vielen allebei terug na 13 nov:
- formulieren: 1-13 nov ±17, 14-30 nov ±7;
- beltikken: 1-13 nov ±16, 14-30 nov ±8.

(GEMETEN)

## Site- en meetwijzigingen rond de daling (git log)
- **12 nov:** prijs uit de hero, 30-dagengarantie weg, url_passthrough en redaction aan. Het terugbelblok kwam die dag terug.
- **15 nov:** afspraakformulier in 2 stappen.
- **16 nov:** terugbelformulier weg van alle pagina's, e-mail verplicht in stap 1.
- **24 nov:** `ads_data_redaction` uit. De meting is sindsdien minstens zo goed als vóór 12 nov.
- **Conclusie:** de daling valt samen met de site- en formulierwijzigingen. De meting verklaart alleen 12-24 nov. (AFGELEID)

## Landingspagina's: conversieratio vóór en na 9 nov

| Pagina | Vóór | Na |
|---|---|---|
| `/student-aan-huis` | 9,3% | 5,1% |
| `/computerhulp-aan-huis-<stad>` | 9,9% | 4,3% |
| `/computerhulp-aan-huis` | 6,8% | 1,3% |
| `/student-aan-huis-<stad>` | 11,1% | 8,2% |

Alle paginatypes dalen tegelijk. Dat wijst op iets gedeelds: componenten, het formulier of de hero. (GEMETEN)

## Zoekwoorden en zoektermen sinds sep

| Thema | Klikken | Conversies | Kosten per conversie |
|---|---|---|---|
| Student | 833 | 84 (10,1%) | €11,2 |
| Computerhulp | 275 | 19 (6,9%) | €15 |
| Reparatie | 207 | 12,7 (6,1%) | €17. Doen we niet; uitgesloten sinds 5 dec |
| TV | 169 | 14 | €12,4. Gepauzeerd |
| Senior | 77 | 2 | €38 |
| Computer/laptop overig | 77 | 3 | €27 |

- **Beste zoekwoorden:**
  - student aan huis (44 conversies, €11,4)
  - student aan huis Den Haag (9,8)
  - computerhulp Den Haag (9,7, €10,1)
  - student aan huis Rotterdam (6,5, €7,5)
  - hulp bij computerproblemen door studenten (5, €6,8)
  - student aan huis Leiden
  - computerhulp Leiden (€8,3)
  - studentaanhuis
  - computerhulp Hellevoetsluis en Zoetermeer
- **Zoekterm** "student aan huis kosten": 96 klikken, 10 conversies.
- **Concentratie:** de top 30 zoekwoorden leveren 82% van de conversies. Geen enkel zoekwoord is een significante verliezer.

## Onderzoek (bronnen via subagent, 6 dec)
- **Geen doorschakelnummers in Nederland.** Echte gesprekken zijn alleen te meten met externe calltracking (https://support.google.com/google-ads/answer/2382961).
- **Bieden.** Slim bieden zou optimaliseren op beltikken. Manual CPC blijft daarom de keuze (https://support.google.com/google-ads/answer/6268632).
- **Match types.** Studies van Optmyzr (2026) en Adalysis (2025) laten zien dat exact en phrase het best werken voor leadgen.
- **Tech-supportbeleid.** Er is geen uitzondering voor hulp aan huis en geen certificering (https://support.google.com/adspolicy/answer/13527027).
- **Local Services Ads** bestaan niet in Nederland voor deze categorie.

## Advies (door eigenaar nog niet besloten)
1. Zet de wijzigingen van 12-16 nov in één bundel terug:
   - de prijsregel bovenaan de pagina;
   - het terugbelformulier;
   - e-mail vrijwillig.
2. Bevries daarna de landingspagina's 4 weken.
3. De eigenaar telt de echte aanvragen per week sinds september en houdt vanaf nu een logboek bij.
4. Pas na de meting verschuift er geld naar het studentthema.
