# Ontwerp en stijl: bevindingen (12 dec 2026)

Opdracht: alleen lezen. Geen code gewijzigd, niets commit, niets live, geen formulier verstuurd.
Oude rapporten niet gebruikt. Alles opnieuw gecontroleerd.

## Wat ik deed

- **Live site** (computerhulpzh.nl), gemeten in Chrome:
  - home op 360 px en 1280 px;
  - `/computerhulp-aan-huis` op 1280 px;
  - `/afspraak-maken` op 360 px;
  - `/tarieven` op 320 px;
  - `/computerhulp-aan-huis-rotterdam` op 360 px.
- **Code** in de werkmap. Let op: `git status` laat open wijzigingen zien. De live site kan dus achterlopen op de code. Regelnummers zijn uit de werkmap.
- **Schermafbeeldingen** in de scratchpad-map (home-360, home-360-scroll, lp-1280, form-360, tarieven-320).

## Bevriezing

`experimenten.md` houdt landingspagina's en gedeelde componenten (Header, StickyMobileBar, Footer, Hero, ServicesSection, PricingSection, HowItWorks, CookieConsent, AfspraakForm, ComfortSection) bevroren tot 3 jan 2027.
Bij elk punt staat of het hieronder valt. Alleen een fout die bezoekers tegenhoudt, of het schrappen van een onware zin, mag nu. Een technische fix (D-9) heeft akkoord van de eigenaar nodig.

## Bevindingen

### D-1 Panelen lopen op de telefoon tot de schermrand (midden)
- **Waar:** `app/tarieven/page.tsx:69` en `:171`, `app/computerhulp-aan-huis/page.tsx:237`, `components/CityPageTemplate.tsx:439, 561, 775, 801, 828`. In totaal 22 bestanden gebruiken `max-w-Xl mx-auto px-4 sm:px-6 panel panel-pad` op het paneel zelf.
- **Wat er mis is:** het paneel is de buitenste wrapper. De 16 px zijlucht zit binnenin, dus het witte vlak loopt tot de rand van het scherm. De afgeronde hoeken (32 px) worden tegen de rand afgesneden. Op de home (`app/page.tsx:254`) staat de zijlucht wel buiten het paneel.
- **Gemeten:** `/tarieven` op 320 px: `.panel` L=0, R=320, radius 32 px, `.panel-section` padding 0. `/computerhulp-aan-huis-rotterdam` op 360 px: twee panelen op 0-360, de rest op 16-344. Home op 360 px: alle panelen op 16-344.
- **Voor de klant:** het ziet er niet verzorgd uit. Paginaranden verschillen per pagina. Dat past niet bij "consistent en vertrouwd".
- **Voorstel:** zet de zijlucht op de buitenste wrapper (`px-4 sm:px-6` in `.panel-section`, of een `.panel-wrap`-klasse met `mx-4 sm:mx-6`). Dan is elke pagina hetzelfde als de home. Eén component vervangt dan 22 losse wrappers.
- **Bevriezing:** de stadspagina's en landingspagina's vallen eronder; wacht tot 3 jan. Andere pagina's kunnen nu.
- **Zekerheid:** hoog (gemeten).

### D-2 Op 360 px heeft de vaste balk geen tekst bij "Afspraak" (hoog)
- **Waar:** `components/layout/StickyMobileBar.tsx:86` (`hidden min-[390px]:inline`) en `:79`, `:106` (WhatsApp-knop zonder tekst).
- **Wat er mis is:** onder 390 px valt het woord "Afspraak" weg. Over blijft een kalendericoon in een witte knop. Voor iemand van 75 is dat niet te begrijpen. De WhatsApp-knop heeft ook geen tekst.
- **Gemeten:** op 360 px staat de balk onderaan: een blauwe belknop (ruim), en twee vierkante knoppen zonder tekst (kalender en WhatsApp). De belknop is 48 px hoog; de kleine knoppen zijn 48 px breed.
- **Voor de klant:** de tweede actie (afspraak) is voor een deel van de bezoekers niet te herkennen. Dat geldt vooral voor het toestel met de meeste bezoekers (360 px).
- **Voorstel:** het woord "Afspraak" altijd tonen. De belknop mag korter ("Bel") als dat nodig is om ruimte te maken. WhatsApp mag weg uit de balk of krijgt een tekst. Breng dat in twee varianten naar de eigenaar.
- **Bevriezing:** ja (StickyMobileBar). Wacht tot 3 jan.
- **Zekerheid:** hoog voor het gedrag (gemeten), midden voor de oplossing.

### D-3 Op desktop is "Afspraak maken" sterker dan "Bel" (midden)
- **Waar:** `components/layout/Header.tsx:128` (Bel als `nav-link`, tekst met icoon) en `:134` (Afspraak als `btn-header-cta`, blauwe knop).
- **Wat er mis is:** de huisregel zegt: belknop eerst. Hier is de blauwe knop de afspraak. Bellen is een gewone tekstlink.
- **Gemeten:** 1280 px, de header toont links en rechts "Bel 085-8002006" als tekst en "Afspraak maken" als blauwe knop.
- **Voor de klant:** wie wil bellen, ziet de minst opvallende actie. Dat is het tegenovergestelde van wat deze doelgroep wil.
- **Voorstel:** "Bel 085-8002006" als witte of omlijnde knop (`btn-secondary`-stijl, 44 px hoog). "Afspraak maken" blijft blauw. Dat is de regel uit de hero.
- **Bevriezing:** ja (Header).
- **Zekerheid:** midden. Het gaat om de volgorde van de regel, en die is niet in de cijfers getoetst.

### D-4 Op de tarieven-blok is de tweede knop een tekstlink (midden)
- **Waar:** `components/sections/PricingSection.tsx:71` (`btn-primary`, Bel) en `:75-80` (Afspraak als tekstlink, `text-blue-700`, geen rand).
- **Vergelijk:** `components/sections/HowItWorksSection.tsx:75` gebruikt `btn-secondary` voor dezelfde actie, en de hero gebruikt `btn-hero-secondary`.
- **Wat er mis is:** dezelfde twee acties zien er op elke pagina anders uit. Op de tarieven-blok lijkt de afspraak zwakker dan de rest.
- **Voorstel:** `btn-secondary` ook in `PricingSection`.
- **Bevriezing:** ja (PricingSection).
- **Zekerheid:** hoog (code), midden (effect).

### D-5 Cookietekst is 13 px op de telefoon (midden)
- **Waar:** `components/CookieConsent.tsx:102` (`text-[13px] sm:text-sm`).
- **Wat er mis is:** de tekst waarop iemand moet beslissen is kleiner dan de rest van de site (basis 16 px). De knoppen zijn wel 44 px hoog en gelijk van kleur. Dat is goed.
- **Gemeten:** 13 px op 360 px, twee elementen op de home. Op 1280 px staat de melding rechtsonder en dekt de link "Alle diensten" af (zie D-11).
- **Voorstel:** 16 px op de telefoon (`text-sm`). De melding wordt dan een regel hoger. Dat moet na controle van de hoogte boven de balk.
- **Bevriezing:** ja (CookieConsent). Alleen na akkoord van de eigenaar en na 3 jan, tenzij het bezoekers tegenhoudt.
- **Zekerheid:** hoog voor de maat (gemeten).

### D-6 Plaatstegels op de home zijn 13 px (laag)
- **Waar:** `components/sections/LocalCitiesSection.tsx:64` (`text-[13px] sm:text-sm`).
- **Voorstel:** 16 px op de telefoon. De tegels zijn breed genoeg.
- **Bevriezing:** nee voor de home, maar de tegel is een gedeeld onderdeel. Overleggen.
- **Zekerheid:** hoog (code).

### D-7 Kicker boven de koppen is 14,4 px (laag)
- **Waar:** `app/globals.css:210-213` (`.eyebrow`), `:226-229` (`.section-eyebrow`), `:633-636` (`.hero-eyebrow`). Alle drie `font-size: 0.9rem`, gewicht 800, uppercase.
- **Gemeten:** 14,4 px, zeven elementen op de home bij 360 px.
- **Voorstel:** 1rem met `letter-spacing` 0,06em. Dan blijft de kicker kleiner dan de kop, en is hij toch goed te lezen.
- **Bevriezing:** `.hero-eyebrow` valt eronder. De andere twee niet.
- **Zekerheid:** midden.

### D-8 Koppen hebben geen vaste maten (midden)
- **Waar:**
  - `components/sections/PricingSection.tsx:40` gebruikt `content-title` (de kleine tussenkop, 1,15 tot 1,4 rem). De andere secties gebruiken `section-title` (`HowItWorksSection.tsx:49`).
  - `app/globals.css:271-274`: `.cta-title` staat vast op 2rem. `.section-title` schaalt van 25,6 px tot 32 px. Op 320 px is de blauwe band-kop dus groter dan de sectiekoppen.
  - Subpagina's gebruiken `.section-title-lg` (`globals.css:261`). Gemeten op `/tarieven` bij 320 px: H1 27,2 px. Op de home bij 360 px: H1 34 px.
  - `/tarieven` zet een deel van de H1 in blauw en centreert hem. De home zet een markering achter het kernwoord (`.hero-highlight`) en links uitgelijnd. Gemeten: beide zijn zichtbaar anders.
- **Voor de klant:** het lijkt op verschillende sites. Een kop die kleiner is dan de kop van de band eronder, geeft geen rust.
- **Voorstel:** één kopschaal voor alle sectiekoppen (`section-title`). Eén H1-stijl per paginatype: de hero links, de subpagina's ook. Blauwe deelkoppen alleen op `/tarieven` weghalen of overal toepassen.
- **Bevriezing:** `PricingSection` en de hero vallen eronder. Subpagina's niet.
- **Zekerheid:** hoog (gemeten maten), midden (de keuze).

### D-9 "Open menu" staat in het Engels (midden, technisch)
- **Waar:** `components/layout/Header.tsx:156`: `aria-label={mobileMenuOpen ? "Sluit menu" : "Open menu"}`.
- **Gemeten:** op live `/computerhulp-aan-huis-rotterdam` is de knop `aria-label="Open menu"`.
- **Voor de klant:** een schermlezer leest een Engels woord. Dat is een toegankelijkheidsfout en een vertrouwensfout.
- **Voorstel:** "Open menu" wordt "Menu openen". Eén regel, geen visuele wijziging.
- **Bevriezing:** Header valt eronder. Dit is een technische fix, dus alleen na akkoord van de eigenaar.
- **Zekerheid:** hoog.

### D-10 Links in lopende tekst zijn 23 px hoog (laag)
- **Waar:** `.text-link` in `app/globals.css` (`:322-326`), gebruikt in lopende tekst. Op de home, in de alinea over de werkgebied (`P.body-copy`): "Den Haag", "Rotterdam", "Leiden", "computerhulp aan huis", "student aan huis", "085-8002006", "maak een afspraak online" zijn 23 px hoog.
- **Gemeten:** 360 px, 12 links.
- **Voorstel:** `min-height` 44 px voor tekstlinks in een alinea laat de regels uit elkaar lopen. Een betere optie: de plaatsen als tegels zetten (`.footer-city-tag` of `.nearby-city-link`, beide ruim 40 px). Dat heeft de meeste waarde bij de telefoonlink.
- **Bevriezing:** nee (shared CSS maar niet op de landingspagina's).
- **Zekerheid:** midden. WCAG 2.5.8 staat inline links uit, maar de huisregel is 44 px.

### D-11 Op desktop dekt de cookiemelding een link af (laag)
- **Gemeten:** 1280 x 800. De melding rechtsonder dekt "Alle diensten" af en de eerste dienstenkop staat er vlak naast.
- **Voorstel:** de melding onderaan de pagina laten staan, of op desktop 1 regel hoog en breed onder de inhoud. Dat is een keuze van de eigenaar.
- **Bevriezing:** ja (CookieConsent).
- **Zekerheid:** midden.

### D-12 Grijze hulptekst kan beter (laag)
- **Waar:** `text-gray-500` op 35 plekken, o.a. `components/sections/PricingSection.tsx:51` ("incl. btw"), `components/TestimonialsCarousel.tsx:32, 41` (datum en plaats), `app/waarom-ons/page.tsx:107`, `app/kennisbank/page.tsx:138`.
- **Berekend:** `#6b7280` op wit is ongeveer 4,8:1 (WCAG). APCA is niet gemeten. Voor 14 tot 16 px regulier is dat aan de krappe kant voor deze doelgroep.
- **Voorstel:** `text-gray-600` voor alle hulptekst. Dat geeft ruim boven 7:1 (berekend). `text-gray-400` (`app/locaties/page.tsx:281`, breadcrumb-pijltje) mag blijven: dat is versiering.
- **Bevriezing:** alleen op landingspagina's en gedeelde componenten.
- **Zekerheid:** midden. De contrastcijfers zijn berekend, niet met APCA gemeten.

### D-13 Alle knoppen en de tijdlijn lopen naar indigo (laag, vraag)
- **Waar:** `app/globals.css:185` (`.btn-primary`), `:202` (`.btn-submit`), `:264` (`.section-title::after`), `:464` (`.timeline-dot`), en de header en de balk.
- **Wat er is:** de verloop gaat van blauw-600 naar indigo-700. De regel zegt blauw. Het is consistent over de hele site, dus het ziet er goed uit.
- **Voorstel:** niet wijzigen zonder keuze van de eigenaar. Dit is een merkbeslissing: een vlakke blauwe knop (`bg-blue-700`) of het verloop houden.
- **Zekerheid:** midden.

### D-14 Losse opmerkingen in de stijl (laag)
- `app/globals.css:226` en `:261` noemen "Inter". Het lettertype is het systeemlettertype. Een verouderde opmerking, geen effect op de site.
- `app/globals.css` regel 1 van de layer-opmerkingen: "Lange Nederlandse woorden ... pasten bij tekst op 200%". Dat is historisch en klopt nog.

### D-15 Op de telefoon is er bij het formulier geen zichtbare belknop (midden)
- **Waar:** `app/afspraak-maken/page.tsx` en `components/AfspraakForm.tsx`. De enige telefoonlink is het icoon in de header (`Header.tsx:147`, 44 px, geen tekst).
- **Gemeten:** 360 px. Bovenaan het formulier staat alleen de titel en een alinea. Geen knop om te bellen. De sticky balk staat op deze pagina uit.
- **Voor de klant:** wie niet wil invullen, heeft geen zichtbare plek om te bellen. Dat is precies de groep die dan afhaakt.
- **Voorstel:** één regel onder de intro: "Liever bellen? 085-8002006" als `btn-secondary` of als knop met tekst. Dit is ook een vraag aan de conversiespecialist.
- **Bevriezing:** ja (AfspraakForm).
- **Zekerheid:** midden.

### Wat goed is (gemeten of gezien)
- **Foto's:** de herofoto van `/computerhulp-aan-huis` toont een student en een oudere vrouw samen met een laptop. De twee dienstfoto's op de home tonen ook een student mét een klant (laptop; wifi). Ik heb niet alle foto's op de site gecontroleerd.
- **Knoppen en tikdoelen:** de belknop op de hero is op 360 px ongeveer 60 px hoog (uit de schermafbeelding) en de volle breedte van het scherm. De tekstvelden in het formulier zijn 63 px hoog (gemeten). De footer-plaatstags zijn 44 px hoog. Alle gemeten knoppen met tekst zijn ruim 44 px. De uitzondering is D-10.
- **Cookiemelding:** weigeren en accepteren zien er gelijk uit, met gelijke breedte en 44 px hoogte. Dat is de juiste keuze.
- **Formulier op 360 px:** labels 16 px, velden 63 px hoog, geen horizontale scroll. De honingpot ("controle") staat buiten beeld, `aria-hidden` en `tabindex=-1`. Dat is goed.
- **Tekst op 200%:** niet met de echte browserzoom gemeten. Benadering met een root-font van 32 px op `/computerhulp-aan-huis-rotterdam` bij 360 px: pagina-breedte blijft 360 px (geen horizontale scroll op paginaniveau). Een karrouselkaart en een onderdeel buiten de carrousel lopen wel buiten beeld. Dat is in de carrousel ingesloten.
- **Beweging:** `prefers-reduced-motion` is afgevangen in `globals.css` (regels 1094 en verder).
- **Focus:** `:focus-visible` met 3 px ring, wit op donker en blauw op licht (`globals.css` regels 1030-1065).

## Volgorde voorstel (na 3 jan 2027, tenzij anders gezegd)

1. D-9 (technisch, nu, na akkoord eigenaar).
2. D-1 en D-2 (grootste zichtbare verschillen op de telefoon).
3. D-3 en D-4 (belknop eerst, dezelfde knopstijl).
4. D-5 en D-8 (leesbaarheid en kopschaal).
5. De rest.

Eén wijziging per keer op de landingspagina's, zoals `kantoor/README.md` voorschrijft.

## Beperkingen

- Niet gemeten: `/diensten`, `/faq`, `/student-aan-huis`, bevestigingspagina's, footer op 1280 px, de desktop-header tussen 768 en 1023 px.
- Geen APCA-berekening. Contrast is WCAG berekend.
- Geen echte browserzoom op 200%.
- Live site kan achterlopen op de werkmap (uncommitted wijzigingen).
