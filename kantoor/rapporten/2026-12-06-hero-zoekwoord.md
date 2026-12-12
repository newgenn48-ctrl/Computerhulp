# Zoekwoord in de herozin (V-16): klaargezet, nog niet gebouwd

**Opdracht van de eigenaar (6 dec 2026):** "Ja, klaarzetten".

**Wanneer:** na de meetperiode van het formulier, rond januari 2027. Dit gaat mee in dezelfde tekstbundel als de andere wijzigingen op de landingspagina's. Nu nog niet bouwen: de herozin staat op alle Ads-landingspagina's, dus nu bouwen zou de meting verstoren.

## Waarom
- De titel, de H1 en het webadres bevatten het zoekwoord al.
- Op de stadspagina's staat het woord al 20-30 keer (geteld op 6 dec). Vaker herhalen helpt niet.
- Alleen de eerste zin onder de H1 noemt het zoekwoord niet. Eén keer, vroeg en natuurlijk is genoeg.
- De vorm met een vraag aan het begin blijft. Alleen het tweede deel verandert.

## De wijzigingen

Alleen het vetgedrukte is nieuw. De rest van de zin blijft zoals hij is.

### 1. Stadspagina's computerhulp (`components/CityPageTemplate.tsx:75`, ±51 pagina's)
- **Nu:** Heeft u hulp nodig bij uw computer, printer, internet, e-mail, tablet of telefoon? Een geduldige HBO IT-student komt bij u thuis in {cityName}, lost het op en legt het rustig uit. Meestal binnen 24 uur.
- **Nieuw:** Heeft u hulp nodig bij uw computer, printer, internet, e-mail, tablet of telefoon? **Dan is er computerhulp aan huis in {cityName}:** een geduldige HBO IT-student komt bij u thuis, lost het op en legt het rustig uit. Meestal binnen 24 uur.

### 2. Stadspagina's student (`components/CityPageTemplate.tsx:100`, ±51 pagina's)
- **Nu:** … Dan komt er een geduldige HBO IT-student aan huis in {cityName}, die het oplost en rustig uitlegt.
- **Nieuw:** … Dan komt er **een student aan huis in {cityName}:** een geduldige HBO IT-student die het oplost en rustig uitlegt.

### 3. Hub computerhulp (`app/computerhulp-aan-huis/page.tsx:210`)
- **Nieuw:** … tablet of telefoon? **Dan is er computerhulp aan huis in heel {BUSINESS.REGION}:** een geduldige HBO IT-student komt bij u thuis, lost het op en legt het rustig uit. Meestal binnen 24 uur.

### 4. Hub student (`app/student-aan-huis/page.tsx:175`)
- **Nu:** … Dan komt er een geduldige computerstudent aan huis: een HBO IT-student die het oplost en rustig uitlegt.
- **Nieuw:** … Dan komt er **een student aan huis:** een geduldige HBO IT-student die het oplost en rustig uitlegt.

### 5. Regiopagina's (`app/regio/[slug]/page.tsx:142`)
- **Nieuw:** … tablet of telefoon? **Dan is er computerhulp aan huis in {inRegio}:** een geduldige HBO IT-student komt bij u thuis, lost het op en legt het rustig uit. Meestal binnen 24 uur.

## Let op
- **"HBO IT-student"** blijft hier staan zoals het nu is. Dat hoort bij V-5 ("team" en "studenten"), en daarover heeft de eigenaar nog niet beslist. Wordt V-5 eerder of in dezelfde bundel genomen, pas dan alleen het deel na de dubbele punt aan.
- **Controle bij het bouwen:**
  - de hero op 360×640: past de tekst nog boven de belknop?
  - tekst op 200%;
  - `npx tsc`, de build.
- **Meten:** in Search Console, de klikken en de positie per paginatype, 4 weken na livegang. Het effect wordt waarschijnlijk klein. De grotere SEO-hefbomen staan in `2026-12-06-seo.md`: unieke stadsteksten, reviews en het Bedrijfsprofiel.
