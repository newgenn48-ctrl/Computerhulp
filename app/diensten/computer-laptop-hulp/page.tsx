import { Metadata } from 'next'
import Link from 'next/link'
import ServiceCrossLinks from '@/components/ServiceCrossLinks'
import { SHORT_TESTIMONIALS } from '@/lib/testimonials'
import { Icon } from '@/components/icons'
import PricingSection from '@/components/sections/PricingSection'
import Hero from '@/components/sections/Hero'
import HowItWorksSection from '@/components/sections/HowItWorksSection'
import { BUSINESS, PRICING, HOURS, OG_IMAGE, NO_FIX_QUESTION, NO_FIX_PROMISE, BUSINESS_ENTITY_ID } from '@/lib/constants'
import AvailableInCities from '@/components/sections/AvailableInCities'
import TestimonialsSection from '@/components/sections/TestimonialsSection'

export const metadata: Metadata = {
  title: 'Computer- en laptophulp aan huis | Ook pc-hulp',
  description: `Computer- en laptophulp aan huis in ${BUSINESS.REGION}: traag, vastgelopen, kapot scherm of start niet op. Ook pc-hulp. Meestal binnen 24 uur. Bel ${BUSINESS.PHONE}.`,
  openGraph: {
    images: OG_IMAGE,
    title: 'Computer- en laptophulp aan huis',
    description: `Computer of laptop traag, vastgelopen of kapot? Een HBO-student komt bij u thuis in ${BUSINESS.REGION}, maakt het weer in orde en legt het rustig uit.`,
    type: 'website',
    url: 'https://computerhulpzh.nl/diensten/computer-laptop-hulp'},
  alternates: {
    canonical: 'https://computerhulpzh.nl/diensten/computer-laptop-hulp'},
  robots: {
    index: true,
    follow: true}}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Computer- en laptophulp',
  provider: {
    '@type': 'LocalBusiness',
    '@id': BUSINESS_ENTITY_ID,
    name: BUSINESS.NAME,
    telephone: BUSINESS.PHONE_INTL,
    email: BUSINESS.EMAIL,
    address: {
      '@type': 'PostalAddress',
      addressRegion: BUSINESS.REGION,
      addressCountry: BUSINESS.COUNTRY
    }
  },
  areaServed: {
    '@type': 'State',
    name: BUSINESS.REGION
  },
  offers: {
    '@type': 'Offer',
    price: PRICING.PER_QUARTER_NUM.toString(),
    priceCurrency: 'EUR'
  },
  description: 'Computer- en laptophulp aan huis in Zuid-Holland: trage computers, opstartproblemen, foutmeldingen, eerlijk advies bij een kapot onderdeel, pc-hulp en overzetten naar een nieuwe computer.'}

const breadcrumbData = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://computerhulpzh.nl'
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Diensten',
      item: 'https://computerhulpzh.nl/diensten'
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Computer- en laptophulp',
      item: 'https://computerhulpzh.nl/diensten/computer-laptop-hulp'
    }
  ]
}

const faqData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: `Hoe snel kunnen jullie langskomen voor computerhulp?`, acceptedAnswer: { '@type': 'Answer', text: `Meestal binnen 24 uur. Bij spoed proberen we vaak nog dezelfde dag te komen. We zijn 7 dagen per week bereikbaar van ${HOURS.OPEN} tot ${HOURS.CLOSE} uur.` } },
    { '@type': 'Question', name: `Mijn computer start helemaal niet meer op. Komen jullie dan ook?`, acceptedAnswer: { '@type': 'Answer', text: `Ja. Vaak krijgen we hem bij u thuis gewoon weer aan de praat. Lukt dat niet, dan stellen we eerst uw bestanden veilig en zeggen we eerlijk wat de beste vervolgstap is.` } },
    { '@type': 'Question', name: `Vervangen jullie ook een kapot scherm of een lege accu?`, acceptedAnswer: { '@type': 'Answer', text: `Nee, onderdelen vervangen doen wij niet. We kijken wel bij u thuis wat er kapot is, stellen eerst uw bestanden veilig en vertellen u eerlijk of repareren nog de moeite waard is.` } },
    { '@type': 'Question', name: `Moet mijn laptop of pc mee naar een werkplaats?`, acceptedAnswer: { '@type': 'Answer', text: `Nee. We werken bij u thuis, ook aan een vaste pc: u hoeft niets los te koppelen of te sjouwen. Alleen bij een enkele hardwarefout, zoals een moederbordprobleem, overleggen we of een werkplaats zinvol is.` } },
    { '@type': 'Question', name: `Raak ik mijn bestanden kwijt als jullie het oplossen?`, acceptedAnswer: { '@type': 'Answer', text: `Daar doen we alles aan om het te voorkomen. Waar mogelijk stellen we eerst uw documenten en foto’s veilig, en pas daarna lossen we het probleem op.` } },
    { '@type': 'Question', name: `Helpen jullie met alle merken laptops en computers?`, acceptedAnswer: { '@type': 'Answer', text: `Ja, met alle merken en alle besturingssystemen, laptop en vaste pc.` } },
    { '@type': 'Question', name: `Kan mijn oudere computer nog sneller worden?`, acceptedAnswer: { '@type': 'Answer', text: `Vaak wel. We ruimen op, halen programma’s weg die op de achtergrond meedraaien en werken alles bij. Helpt dat niet genoeg, dan kan een snellere schijf (een SSD) veel schelen; we vertellen u eerlijk of dat zin heeft. Is uw computer echt aan het einde, dan zeggen we dat eerlijk en helpen we met de overstap naar een nieuwe.` } },
    { '@type': 'Question', name: NO_FIX_QUESTION, acceptedAnswer: { '@type': 'Answer', text: NO_FIX_PROMISE } },
    { '@type': 'Question', name: `Wat kost computerhulp aan huis?`, acceptedAnswer: { '@type': 'Answer', text: `${PRICING.PER_QUARTER} per kwartier, met een minimum van drie kwartier (${PRICING.MINIMUM_TOTAL}). Voorrijden kost ${PRICING.TRAVEL} in heel ${BUSINESS.REGION}. Betalen doet u achteraf, via pin, contant of Tikkie.` } },
  ]
}

const services = [
  `Trage computer of laptop weer snel maken`,
  `Computer start niet op of loopt vast`,
  `Foutmeldingen, pop-ups en ongewenste programma’s weghalen`,
  `Nieuwe computer of laptop aansluiten en alles overzetten`,
  `Systeem en programma’s bijwerken`,
  `Eerlijke diagnose als iets niet meer werkt`,
  `Vaste pc: beeldscherm, printer en kabels netjes aangesloten`,
  `Onderhoud en opschoning`,
  `Bestanden veiligstellen voordat we beginnen`,
  `Alle merken en systemen`,
]

const faqs = [
  { question: `Hoe snel kunnen jullie langskomen voor computerhulp?`, answer: `Meestal binnen 24 uur. Bij spoed proberen we vaak nog dezelfde dag te komen. We zijn 7 dagen per week bereikbaar van ${HOURS.OPEN} tot ${HOURS.CLOSE} uur.` },
  { question: `Mijn computer start helemaal niet meer op. Komen jullie dan ook?`, answer: `Ja. Vaak krijgen we hem bij u thuis gewoon weer aan de praat. Lukt dat niet, dan stellen we eerst uw bestanden veilig en zeggen we eerlijk wat de beste vervolgstap is.` },
  { question: `Vervangen jullie ook een kapot scherm of een lege accu?`, answer: `Nee, onderdelen vervangen doen wij niet. We kijken wel bij u thuis wat er kapot is, stellen eerst uw bestanden veilig en vertellen u eerlijk of repareren nog de moeite waard is.` },
  { question: `Moet mijn laptop of pc mee naar een werkplaats?`, answer: `Nee. We werken bij u thuis, ook aan een vaste pc: u hoeft niets los te koppelen of te sjouwen. Alleen bij een enkele hardwarefout, zoals een moederbordprobleem, overleggen we of een werkplaats zinvol is.` },
  { question: `Raak ik mijn bestanden kwijt als jullie het oplossen?`, answer: `Daar doen we alles aan om het te voorkomen. Waar mogelijk stellen we eerst uw documenten en foto’s veilig, en pas daarna lossen we het probleem op.` },
  { question: `Helpen jullie met alle merken laptops en computers?`, answer: `Ja, met alle merken en alle besturingssystemen, laptop en vaste pc.` },
  { question: `Kan mijn oudere computer nog sneller worden?`, answer: `Vaak wel. We ruimen op, halen programma’s weg die op de achtergrond meedraaien en werken alles bij. Helpt dat niet genoeg, dan kan een snellere schijf (een SSD) veel schelen; we vertellen u eerlijk of dat zin heeft. Is uw computer echt aan het einde, dan zeggen we dat eerlijk en helpen we met de overstap naar een nieuwe.` },
  { question: NO_FIX_QUESTION, answer: NO_FIX_PROMISE },
  { question: `Wat kost computerhulp aan huis?`, answer: `${PRICING.PER_QUARTER} per kwartier, met een minimum van drie kwartier (${PRICING.MINIMUM_TOTAL}). Voorrijden kost ${PRICING.TRAVEL} in heel ${BUSINESS.REGION}. Betalen doet u achteraf, via pin, contant of Tikkie.` },
]

export default function ComputerLaptopHulpPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }}
      />

      {/* Hero - Split Layout */}
      <Hero
        imageSrc="/dienst-computer-laptop-16x9.webp"
        imageLooseMobile="/dienst-computer-laptop-los.webp"
        imageAlt="Student wijst iets aan op de laptop van een oudere man aan de eettafel"
        ariaLabel="Computer & Laptop aan huis hero"
        eyebrow={<>Computer, laptop en pc · {BUSINESS.REGION}</>}
        /* H1 gelijk aan de paginatitel. Hier stond "Computerhulp en
           laptophulp aan huis": dat begint met de hoofdterm van de homepage
           en van /computerhulp-aan-huis, zodat deze dienstpagina met die
           twee om hetzelfde zoekwoord concurreerde. */
        title={<>Computer- en <span className="hero-highlight">laptophulp</span> aan huis</>}
        descriptions={[
          <>Heeft u hulp nodig bij uw computer of laptop? Traag, vastgelopen, rare meldingen of start hij niet meer op? Een HBO-student komt bij u thuis, kijkt rustig mee en lost het op, <strong>in gewone taal uitgelegd</strong>.</>,
        ]}
        trustLine=""
        pills={[
          { icon: 'money', label: 'Betaalbare tarieven' },
          { icon: 'book', label: 'IT-studenten uit de regio' },
          { icon: 'check', label: '7 dagen per week' },
        ]}
      />


      {/* Wat wij voor u doen, check-list */}
      <section className="py-12 lg:py-16 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="section-eyebrow">Onze hulp</p>
            <h2 className="section-title">Wat wij voor u doen</h2>
            <p className="section-subtitle">Van een trage laptop tot een vaste pc die niet meer wil: allemaal bij u thuis.</p>
          </div>
          <div className="card-bezel max-w-3xl mx-auto">
            <div className="card-bezel-inner p-6 sm:p-8">
              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
            {services.map((service, idx) => (
              <div key={idx} className="flex items-start gap-3 py-1">
                <Icon name="check" className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" strokeWidth={2} aria-hidden="true" />
                <span className="text-gray-700">{service}</span>
              </div>
            ))}
            </div>
            </div>
          </div>
        </div>
      </section>

      <HowItWorksSection />

      {/* Testimonials - Swipeable Carousel */}
      <TestimonialsSection
        testimonials={SHORT_TESTIMONIALS}
        subtitle="Ervaringen van klanten uit heel Zuid-Holland"
      />
      <PricingSection />

      {/* FAQ Section */}
      <section className="py-12 lg:py-16 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="section-title">
              Veelgestelde vragen
            </h2>
            <p className="section-subtitle">
              Over computer en laptop hulp aan huis
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <details key={idx} className="group faq-item">
                <summary className="faq-summary">
                  {faq.question}
                  <Icon name="chevron-down" className="w-5 h-5 text-gray-500 transition-transform group-open:rotate-180" strokeWidth={2} />
                </summary>
                <div className="faq-answer">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Content */}
      <section className="panel-section" aria-labelledby="seo-content-heading">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 panel panel-pad">
          <h2 id="seo-content-heading" className="section-title mb-6">Computerhulp, pc-hulp en laptophulp bij u thuis</h2>
          {/* Hier stond `prose prose-lg`, maar de typography-plugin is niet
              geïnstalleerd: die klassen deden niets. De leesmaat komt nu van
              .body-copy, en twee alinea's onder elkaar krijgen weer lucht. */}
          <div className="body-copy text-gray-700 [&>p+p]:mt-4">
            <p>Een computer die traag is, vastloopt, rare meldingen geeft of helemaal niet meer opstart: we zien het dagelijks. Onze HBO-student komt bij u thuis in heel {BUSINESS.REGION}, meestal binnen 24 uur, en begint met een eerlijke diagnose. Eerst begrijpen wat er aan de hand is, dan pas oplossen. Zo betaalt u nooit voor werk dat niet nodig is.</p>
            <h3 className="content-title mt-8 mb-2">Trage computer of laptop</h3>
            <p>Een trage computer is meestal geen reden voor een nieuwe. We ruimen op, halen programma’s weg die op de achtergrond meedraaien, werken het systeem bij en zetten de instellingen goed. Helpt dat niet genoeg, dan kan een snellere schijf (een SSD) veel schelen. We adviseren eerlijk wat zin heeft.</p>
            <h3 className="content-title mt-8 mb-2">Start niet op, loopt vast of geeft foutmeldingen</h3>
            <p>Bij een computer die niet meer opstart of steeds vastloopt zoeken we eerst naar de oorzaak, in plaats van symptomen te bestrijden. Ongewenste pop-ups en meldingen halen we weg en we zorgen dat het probleem niet volgende week terugkomt. Waar mogelijk stellen we eerst uw documenten en foto’s veilig.</p>
            {/* Hier stond "Vervangen aan huis: scherm, accu en toetsenbord".
                Reparaties en onderdelen doet de eigenaar niet (besluit 25 nov
                2026); niet terugzetten. */}
            <h3 className="content-title mt-8 mb-2">Kapot scherm of accu: eerst eerlijk advies</h3>
            <p>Onderdelen vervangen doen wij niet. We kijken wel bij u thuis wat er aan de hand is, stellen eerst uw bestanden veilig en vertellen u eerlijk of repareren nog de moeite waard is. Is een nieuwe laptop verstandiger, dan zetten we al uw bestanden en instellingen voor u over.</p>
            <h3 className="content-title mt-8 mb-2">Pc-hulp aan huis: uw vaste computer</h3>
            <p>Een desktop-pc brengt u niet zomaar even naar een winkel: kabels los, beeldscherm mee en thuis alles weer aansluiten. Daarom komen wij naar u. We werken op de plek waar uw pc staat, sluiten beeldscherm, printer en luidsprekers netjes aan en zorgen dat alles weer soepel loopt.</p>
            <h3 className="content-title mt-8 mb-2">Een HBO-student die bij u thuiskomt</h3>
            <p>U hoeft nergens naartoe en niets te sjouwen. Onze student neemt gereedschap en kabels mee, lost het ter plekke op en legt in gewone taal uit wat er aan de hand was. Ook ’s avonds en in het weekend, zonder toeslag. Is een nieuwe computer toch de beste keuze, dan helpen we met het <Link href="/diensten/dataherstel-backup" className="text-link">overzetten van uw bestanden</Link> en zorgen we dat <Link href="/diensten/printer-scanner-hulp" className="text-link">printer</Link> en <Link href="/diensten/wifi-internet-hulp" className="text-link">wifi</Link> meteen werken.</p>
          </div>
        </div>
      </section>

      <ServiceCrossLinks currentService="computer-laptop-hulp" serviceName="Computer- en laptophulp" />


      <AvailableInCities serviceLabel="Computer- en laptophulp" />
      {/* CTA */}
      <section className="cta-section-blue">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="cta-title mb-6">
            Computer- of laptopprobleem?
          </h2>
          <p className="text-xl text-blue-50 mb-10">
            Neem contact op en we komen vandaag of morgen al bij u langs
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
              <Icon name="arrow-right-short" className="w-6 h-6" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
