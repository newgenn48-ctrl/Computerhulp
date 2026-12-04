import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Icon } from '@/components/icons'
import Hero, { HeroTrustLinks } from '@/components/sections/Hero'
import ServicesSection from '@/components/ServicesSection'
import ComfortSection from '@/components/sections/ComfortSection'
import LocalCitiesSection from '@/components/sections/LocalCitiesSection'
import HowItWorksSection from '@/components/sections/HowItWorksSection'
import {
  BUSINESS,
  PRICING,
  HOURS,
  OG_IMAGE,
  BUSINESS_DESCRIPTION,
  BUSINESS_ENTITY_ID,
  BUSINESS_IMAGES,
  BUSINESS_GEO,
} from '@/lib/constants'
import { HUB_TESTIMONIALS } from '@/lib/testimonials'
import { TOP_CITIES } from '@/lib/cities'
import TestimonialsSection from '@/components/sections/TestimonialsSection'


export const metadata: Metadata = {
  // Homepage richt zich op merk + regio; de hub /computerhulp-aan-huis is de enige doelpagina
  // voor 'computerhulp aan huis' (beide stonden op hetzelfde zoekwoord en hielden elkaar laag).
  title: `Computerhulp ${BUSINESS.REGION} | Aan huis, meestal binnen 24 uur`,
  description: `Computerproblemen? Computerhulp aan huis in ${BUSINESS.REGION}. Laptop, wifi, printer en meer. Meestal binnen 24 uur, ${PRICING.TRAVEL} voorrijkosten. Bel ${BUSINESS.PHONE}.`,
  openGraph: {
    images: OG_IMAGE,
    title: `Computerhulp aan huis ${BUSINESS.REGION} | Meestal binnen 24 uur`,
    description: `Computerproblemen? Computerhulp aan huis in ${BUSINESS.REGION}. Laptop, wifi, printer en meer. Meestal binnen 24 uur, ${PRICING.TRAVEL} voorrijkosten. Bel ${BUSINESS.PHONE}.`,
    type: 'website',
    url: BUSINESS.URL,
    siteName: BUSINESS.NAME,
    locale: 'nl_NL',
  },
  alternates: {
    canonical: BUSINESS.URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

// ─── Shared FAQ data (used in both JSON-LD and rendered HTML) ───────────────
const faqItems = [
  {
    q: 'Hoe snel kunnen jullie langskomen?',
    a: 'Meestal staan we binnen een dag bij u aan de deur. Heeft u haast? Dan proberen we vaak nog dezelfde dag langs te komen. We zijn elke dag bereikbaar, ook in de avond.',
  },
  {
    q: 'Wat kost het?',
    a: `U betaalt ${PRICING.PER_QUARTER} per kwartier, met een minimum van drie kwartier. Daar komt eenmalig ${PRICING.TRAVEL} voorrijkosten bij. Verder niets: geen abonnement en geen toeslag voor avond of weekend. U betaalt pas achteraf, gewoon via pin, contant of Tikkie.`,
  },
  {
    q: 'Waar kunnen jullie mee helpen?',
    a: 'Eigenlijk met alles wat met een scherm te maken heeft. Een trage computer, een printer die niet werkt, wifi-problemen, e-mail instellen, uw tablet of telefoon, slimme apparaten, u noemt het. En als u gewoon iets wilt leren, helpen we daar ook graag bij.',
  },
  {
    q: 'Komen jullie ook in mijn woonplaats?',
    a: `Wij komen in heel ${BUSINESS.REGION} bij u thuis: Den Haag, Rotterdam, Leiden, Delft, Zoetermeer, Dordrecht, Gouda en nog ruim veertig andere plaatsen, en in de dorpen daartussen. Overal ${PRICING.TRAVEL} voorrijkosten.`,
  },
  {
    q: 'Moet ik iets voorbereiden?',
    a: 'Nee hoor, daar hoeft u zich geen zorgen over te maken. Heeft u wachtwoorden nodig, leg die dan alvast klaar: u typt ze zelf in, wij schrijven niets op en nemen niets mee. Verder brengen wij alles mee wat nodig is.',
  },
]

// ─── Structured data (split @ids to avoid @type collision) ───────────────────
/* Hier stond ook een Organization onder #organization. Dat was een tweede
   bedrijfsentiteit naast de LocalBusiness, met verkeerde logomaten. Er is er
   nu één: BUSINESS_ENTITY_ID. Niet terugzetten (audit 3 dec 2026, D-02). */
const localBusinessData = {
  '@type': 'LocalBusiness',
  // Deze velden staan op elke pagina onder hetzelfde ID, dus ze komen uit
  // constants: anders beweert ooit één van de 143 pagina's iets anders over
  // hetzelfde bedrijf.
  '@id': BUSINESS_ENTITY_ID,
  name: BUSINESS.NAME,
  description: BUSINESS_DESCRIPTION,
  url: BUSINESS.URL,
  sameAs: [BUSINESS.GBP_URL, BUSINESS.TRUSTPILOT_URL],
  telephone: BUSINESS.PHONE_INTL,
  email: BUSINESS.EMAIL,
  // Echte maten van public/logo.png
  logo: {
    '@type': 'ImageObject',
    url: `${BUSINESS.URL}/logo.png`,
    width: 360,
    height: 142,
  },
  image: BUSINESS_IMAGES,
  address: {
    '@type': 'PostalAddress',
    addressRegion: BUSINESS.REGION,
    addressCountry: BUSINESS.COUNTRY,
  },
  geo: BUSINESS_GEO,
  areaServed: [
    ...TOP_CITIES.map((c) => ({ '@type': 'City', name: c.name })),
    { '@type': 'State', name: BUSINESS.REGION },
  ],
  priceRange: '€€',
  currenciesAccepted: 'EUR',
  // Pin, contant en Tikkie: wat de site overal zegt. Creditcard stond hier
  // wel, maar die nemen we niet aan.
  paymentAccepted: 'Cash, Debit Card',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: HOURS.OPEN,
      closes: HOURS.CLOSE,
    },
  ],
}

const websiteData = {
  '@type': 'WebSite',
  '@id': `${BUSINESS.URL}/#website`,
  name: BUSINESS.NAME,
  url: BUSINESS.URL,
  publisher: { '@id': BUSINESS_ENTITY_ID },
  inLanguage: 'nl-NL',
}

const serviceData = {
  '@type': 'Service',
  '@id': `${BUSINESS.URL}/#service`,
  name: 'Computerhulp aan Huis',
  serviceType: 'Computerhulp aan huis',
  provider: { '@id': BUSINESS_ENTITY_ID },
  areaServed: { '@type': 'State', name: BUSINESS.REGION },
  description: `Professionele computerhulp aan huis voor particulieren en kleine ondernemers in ${BUSINESS.REGION}. Wij lossen computer, laptop, printer, wifi en andere IT-problemen snel en vakkundig op.`,
  offers: {
    '@type': 'Offer',
    price: String(PRICING.PER_QUARTER_NUM),
    priceCurrency: 'EUR',
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: String(PRICING.PER_QUARTER_NUM),
      priceCurrency: 'EUR',
      unitText: 'per kwartier',
    },
    validFrom: '2025-01-01',
  },
}

const faqData = {
  '@type': 'FAQPage',
  '@id': `${BUSINESS.URL}/#faq`,
  mainEntity: faqItems.map(item => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
}

const breadcrumbData = {
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BUSINESS.URL },
  ],
}

const testimonials = HUB_TESTIMONIALS


export default function HomePage() {
  return (
    <>
      {/* Structured Data, single @graph with non-colliding @ids */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          localBusinessData,
          websiteData,
          serviceData,
          faqData,
          breadcrumbData,
        ],
      }) }} />

      <Hero
        pills={[
          { icon: 'academic-cap', label: 'Betrouwbare HBO-studenten' },
          { icon: 'money', label: 'Geen abonnement' },
          { icon: 'check', label: 'Betalen pas achteraf' },
          { icon: 'calendar', label: '7 dagen per week' },
        ]}
        imageSrc="/hero-tafel.webp"
        imageLooseMobile="/hero-tafel-los.webp"
        imageAlt={`HBO-student legt aan de keukentafel iets uit op de laptop aan een oudere klant in ${BUSINESS.REGION}`}
        ariaLabel={`${BUSINESS.NAME} hero`}
        eyebrow={`In heel ${BUSINESS.REGION}`}
        title={<>Computerhulp <span className="hero-highlight">aan huis</span> in Zuid-Holland</>}
        descriptions={[
          // Korter gemaakt (4 dec 2026): 31 woorden werden 20, en "HBO" staat
          // al in het eerste voordeel onder de knoppen.
          <>Computer, printer, wifi of telefoon? Een geduldige IT-student komt bij u thuis, lost het op en legt het rustig uit. <strong>Meestal binnen 24 uur.</strong></>,
        ]}
        trustLine={<HeroTrustLinks />}
      />

      {/* Diensten als fotokaarten: het apparaat op de foto vertelt meteen
          waar het vakje over gaat */}
      <ServicesSection
        eyebrow="Onze hulp"
        title="Waar wij u mee helpen"
        subtitle="Kies wat u herkent. U hoeft niet te weten wat er technisch aan de hand is."
        photoCards={true}
        limitServices={6}
        showAllButton={true}
      />
      {/* Standaardfoto van ComfortSection: niet comfort-tafel.webp, want daar
          staan dezelfde twee mensen op als in de hero hierboven. */}
      <ComfortSection />

      {/* Geen prijsblok op de homepage (besluit van de eigenaar, 3 dec 2026).
          Het tarief staat op /tarieven en op de landingspagina's; de link
          onder de heroknoppen gaat daarom hier naar /tarieven. */}

      {/* Reviews */}
      <TestimonialsSection
        testimonials={testimonials}
        subtitle={<>Ervaringen van klanten uit heel {BUSINESS.REGION}</>}
      />

      {/* Zo werkt het */}
      <HowItWorksSection />

      {/* Plaatsen met een eigen zin per stad */}
      <LocalCitiesSection showPrice={false} />

      {/* Eén nummer voor al uw apparaten. Was een paneel over de volle breedte
          met een grote foto en een tweede plaatsenlijst ernaast, terwijl de
          plaatsen er vlak boven al staan. Nu één leeskolom van ~65 tekens:
          rustiger, korter, en dezelfde tekst en links voor Google (3 dec 2026).
          De foto staat nu op de contactkaart bij de veelgestelde vragen. */}
      <section className="panel-section" aria-labelledby="seo-content-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="panel panel-pad">
            <article className="max-w-3xl mx-auto">
              <h2 id="seo-content-heading" className="section-title mb-6">
                Eén nummer voor al uw apparaten
              </h2>
              <div className="space-y-5 text-lg">
                <p className="body-copy text-gray-700">
                  {BUSINESS.NAME} is een kleine, lokale dienst: één telefoonnummer voor computer, telefoon, tablet, printer en wifi. Een HBO-student komt bij u thuis, of u nu in <Link href="/computerhulp-aan-huis-den-haag" className="text-link">Den Haag</Link>, <Link href="/computerhulp-aan-huis-rotterdam" className="text-link">Rotterdam</Link>, <Link href="/computerhulp-aan-huis-leiden" className="text-link">Leiden</Link>, <Link href="/computerhulp-aan-huis-delft" className="text-link">Delft</Link>, <Link href="/computerhulp-aan-huis-zoetermeer" className="text-link">Zoetermeer</Link> of <Link href="/computerhulp-aan-huis-dordrecht" className="text-link">Dordrecht</Link> woont, of in een van de dorpen daartussen.
                </p>
                <p className="body-copy text-gray-700">
                  Kies wat bij u past. Werkt er iets niet, dan is <Link href="/computerhulp-aan-huis" className="text-link">computerhulp aan huis</Link> de snelste weg: van een trage laptop tot een printer die zwijgt. Zoekt u vooral iemand die rustig uitlegt, kijk dan bij <Link href="/student-aan-huis" className="text-link">student aan huis</Link>. En wilt u het zelf leren, dan is er de <Link href="/diensten/computercursus-ouderen" className="text-link">computercursus aan uw eigen keukentafel</Link>. Alle onderwerpen staan op een rij bij <Link href="/diensten" className="text-link">onze diensten</Link>.
                </p>
                <p className="body-copy text-gray-700">
                  Bel ons gerust op <a href={BUSINESS.PHONE_HREF} className="text-link font-semibold">{BUSINESS.PHONE}</a> of <Link href="/afspraak-maken" className="text-link font-semibold">maak een afspraak online</Link>. Wij zijn elke dag bereikbaar van {HOURS.OPEN} tot {HOURS.CLOSE} uur, ook in het weekend.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Veelgestelde vragen met een vaste contactkaart ernaast (3 dec 2026).
          Wie vragen leest, twijfelt nog: de belknop staat dan direct naast
          het antwoord in plaats van pas onderaan de pagina. Op de telefoon
          komt de kaart onder de vragen. De vragen delen hun tekst met de
          JSON-LD hierboven. */}
      <section className="panel-section" aria-labelledby="faq-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="panel panel-pad grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_22rem] gap-8 lg:gap-12 items-start">
            <div>
              <header className="mb-8">
                <p className="section-eyebrow">Goed om te weten</p>
                <h2 id="faq-heading" className="section-title">
                  Veelgestelde vragen
                </h2>
              </header>

              <div className="space-y-4">
                {faqItems.map((faq, idx) => (
                  <details key={idx} className="group faq-item-white">
                    <summary className="faq-summary">
                      {faq.q}
                      <Icon name="chevron-down" className="w-5 h-5 text-gray-500 transition-transform group-open:rotate-180" strokeWidth={2} />
                    </summary>
                    <div className="faq-answer">
                      {faq.a}
                    </div>
                  </details>
                ))}
              </div>
            </div>

            <aside className="lg:sticky lg:top-28" aria-labelledby="contact-card-heading">
              <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-soft-lg">
                <div className="relative h-44">
                  <Image
                    src="/aan-de-deur.webp"
                    alt="HBO-student belt aan bij een oudere vrouw, die hem in de deuropening begroet"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 352px"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 id="contact-card-heading" className="text-xl font-bold text-gray-900">
                    Staat uw vraag er niet bij?
                  </h3>
                  <p className="body-copy text-gray-600 mt-2">
                    Bel ons gerust. We denken met u mee, ook als u nog niet weet wat er precies aan de hand is.
                  </p>
                  <div className="mt-5 flex flex-col gap-3">
                    <a href={BUSINESS.PHONE_HREF} className="btn-primary w-full" aria-label={`Bel ${BUSINESS.PHONE}`}>
                      <Icon name="phone" className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                      <span className="whitespace-nowrap">Bel <span translate="no">{BUSINESS.PHONE}</span></span>
                    </a>
                    <Link href="/afspraak-maken" className="btn-secondary w-full">
                      Afspraak maken
                      <Icon name="arrow-right-short" className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                    </Link>
                  </div>
                  <p className="mt-4 flex items-center gap-2 text-sm text-gray-600">
                    <Icon name="clock" className="w-4 h-4 text-blue-600 flex-shrink-0" strokeWidth={2} aria-hidden="true" />
                    {HOURS.DAYS}, {HOURS.OPEN}–{HOURS.CLOSE} uur
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="cta-section-blue" aria-label="Contact opnemen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="cta-title mb-6">
            Kunnen wij u ergens mee helpen?
          </h2>
          <p className="text-xl text-blue-50 mb-10 max-w-2xl mx-auto">
            Bel ons gerust of plan een afspraak in. Wij komen bij u thuis en helpen het oplossen, rustig en zonder gedoe.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={BUSINESS.PHONE_HREF}
              className="btn-cta-white"
              aria-label={`Bel ${BUSINESS.PHONE}`}
            >
              <Icon name="phone" className="w-6 h-6" strokeWidth={2} aria-hidden="true" />
              <span className="whitespace-nowrap">Bel <span translate="no">{BUSINESS.PHONE}</span></span>
            </a>
            <Link
              href="/afspraak-maken"
              className="btn-cta-dark"
            >
              Afspraak maken
              <Icon name="arrow-right-short" className="w-6 h-6" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
