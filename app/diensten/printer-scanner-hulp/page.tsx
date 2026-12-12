import { Metadata } from 'next'
import Link from 'next/link'
import ServiceCrossLinks from '@/components/ServiceCrossLinks'
import { SHORT_TESTIMONIALS } from '@/lib/testimonials'
import { Icon } from '@/components/icons'
import PricingSection from '@/components/sections/PricingSection'
import Hero from '@/components/sections/Hero'
import HowItWorksSection from '@/components/sections/HowItWorksSection'
import { BUSINESS, PRICING, OG_IMAGE, BUSINESS_ENTITY_ID } from '@/lib/constants'
import AvailableInCities from '@/components/sections/AvailableInCities'
import TestimonialsSection from '@/components/sections/TestimonialsSection'

export const metadata: Metadata = {
  title: 'Printer en scanner installeren aan huis | Ook draadloos',
  description: `Printer print niet of scanner werkt niet? Wij komen bij u thuis in ${BUSINESS.REGION} en helpen u verder. ${PRICING.TRAVEL} voorrijkosten, vaak op dezelfde dag of de volgende dag, met flexibele afspraken. Bel ${BUSINESS.PHONE}.`,
  openGraph: {
    images: OG_IMAGE,
    title: 'Printer- en scannerhulp aan huis',
    description: `Printer print niet of scanner doet het niet? We komen bij u thuis in ${BUSINESS.REGION}. Vaak op dezelfde dag of de volgende dag, met flexibele afspraken.`,
    type: 'website',
    url: 'https://computerhulpzh.nl/diensten/printer-scanner-hulp'},
  alternates: {
    canonical: 'https://computerhulpzh.nl/diensten/printer-scanner-hulp'},
  robots: { index: true, follow: true }}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Printer & Scanner Hulp',
  provider: {
    '@type': 'LocalBusiness',
    '@id': BUSINESS_ENTITY_ID,
    name: BUSINESS.NAME,
    telephone: BUSINESS.PHONE_INTL,
    email: BUSINESS.EMAIL,
    address: { '@type': 'PostalAddress', addressRegion: BUSINESS.REGION, addressCountry: BUSINESS.COUNTRY }
  },
  areaServed: { '@type': 'State', name: BUSINESS.REGION },
  offers: { '@type': 'Offer', price: PRICING.PER_QUARTER_NUM.toString(), priceCurrency: 'EUR' },
  description: 'Professionele printer en scanner hulp aan huis. Installatie, configuratie en problemen oplossen. We komen bij u thuis in Zuid-Holland.'
}

const breadcrumbData = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://computerhulpzh.nl' },
    { '@type': 'ListItem', position: 2, name: 'Diensten', item: 'https://computerhulpzh.nl/diensten' },
    { '@type': 'ListItem', position: 3, name: 'Printer & Scanner Hulp', item: 'https://computerhulpzh.nl/diensten/printer-scanner-hulp' }
  ]
}

const faqData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'Kunnen jullie mijn nieuwe printer installeren?', acceptedAnswer: { '@type': 'Answer', text: 'Ja, we installeren alle merken printers en zorgen dat deze werkt vanaf al uw apparaten.' } },
    { '@type': 'Question', name: 'Helpen jullie ook met draadloos printen?', acceptedAnswer: { '@type': 'Answer', text: 'Ja, we maken uw printer draadloos zodat u kunt printen vanaf laptop, telefoon en tablet.' } },
    { '@type': 'Question', name: 'Waarom print mijn printer niet?', acceptedAnswer: { '@type': 'Answer', text: 'Dit kan vele oorzaken hebben: driverproblemen, verbindingsproblemen, lege inkt, papierstoring, of een offline printer. We onderzoeken dit en helpen u ter plekke.' } },
    { '@type': 'Question', name: 'Kan ik ook scannen naar mijn e-mail?', acceptedAnswer: { '@type': 'Answer', text: 'Ja, als uw printer/scanner dit ondersteunt, stellen we scan naar e-mail in zodat gescande documenten direct naar uw inbox gaan.' } },
    { '@type': 'Question', name: 'Mijn printer is oud, moet ik een nieuwe kopen?', acceptedAnswer: { '@type': 'Answer', text: 'Niet altijd. Vaak ligt het aan een instelling, een stuurprogramma of de wifi, en dat regelen we bij u thuis. Is de printer echt aan het einde, dan zeggen we dat eerlijk en adviseren we u over een nieuwe die past bij hoe u print.' } }
  ]
}

const services = [
  'Nieuwe printer aansluiten en instellen',
  'Draadloos printen via wifi instellen',
  'Scanner installeren en koppelen',
  'Scannen naar e-mail configureren',
  'Printkwaliteit verbeteren',
  'Papierstoring verhelpen',
  'Inktcartridges vervangen',
  'Printer niet gevonden, oplossen',
]

const faqs = [
  { question: 'Kunnen jullie mijn nieuwe printer installeren?', answer: 'Ja, we installeren alle merken printers en zorgen dat deze werkt vanaf al uw computers, telefoons en tablets.' },
  { question: 'Waarom print mijn printer niet?', answer: 'Dit kan vele oorzaken hebben: driverproblemen, verbindingsproblemen, lege inkt, papierstoring, of een offline printer. We onderzoeken dit en helpen u ter plekke.' },
  { question: 'Helpen jullie ook met draadloos printen?', answer: 'Ja, we maken uw printer draadloos zodat u kunt printen vanaf elke plek in huis, ook vanaf uw telefoon of tablet.' },
  { question: 'Kan ik ook scannen naar mijn e-mail?', answer: 'Ja, als uw printer/scanner dit ondersteunt, stellen we scan naar e-mail in zodat gescande documenten direct naar uw inbox gaan.' },
  { question: 'Mijn printer is oud, moet ik een nieuwe kopen?', answer: 'Niet altijd. Vaak ligt het aan een instelling, een stuurprogramma of de wifi, en dat regelen we bij u thuis. Is de printer echt aan het einde, dan zeggen we dat eerlijk en adviseren we u over een nieuwe die past bij hoe u print.' }
]

export default function PrinterScannerHulpPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />

      {/* Hero - Split Layout */}
      <Hero
        imageSrc="/dienst-printer-scanner-16x9.webp"
        imageLooseMobile="/dienst-printer-scanner-los.webp"
        imageAlt="Student laat een vers afgedrukte foto zien aan een oudere vrouw bij de printer"
        ariaLabel="Printer & Scanner aan huis hero"
        eyebrow={<>Printer & Scanner · <span className="whitespace-nowrap">{BUSINESS.REGION}</span></>}
        title={<><span className="hero-highlight">Printerhulp</span> en scannerhulp aan huis</>}
        descriptions={[
          <>Heeft u hulp nodig bij uw printer of scanner? Draadloos printen, scannen of installatie, we regelen het bij u thuis. <strong>De meeste problemen worden binnen de minimale afname opgelost</strong>.</>,
        ]}
        trustLine=""
        pills={[
          { icon: 'money', label: 'Betaalbare tarieven' },
          { icon: 'book', label: 'IT-studenten uit de regio' },
          { icon: 'check', label: '7 dagen per week' },
          { icon: 'clock', label: 'Vaak vandaag of morgen geholpen' },
        ]}
      />


      {/* Wat wij voor u doen, check-list */}
      <section className="py-12 lg:py-16 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="section-eyebrow">Onze hulp</p>
            <h2 className="section-title">Wat wij voor u doen</h2>
            <p className="section-subtitle">Alles rondom printers en scanners, installatie, instellingen, storingen.</p>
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
          <div className="text-center mb-10">
            <p className="section-eyebrow">FAQ</p>
            <h2 className="section-title">Veelgestelde vragen</h2>
            <p className="section-subtitle">Over printer en scanner hulp aan huis</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <details key={idx} className="group faq-item">
                <summary className="faq-summary">
                  {faq.question}
                  <Icon name="chevron-down" className="w-5 h-5 text-gray-500 transition-transform group-open:rotate-180" strokeWidth={2} />
                </summary>
                <div className="faq-answer">{faq.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Content */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="content-title mb-4">Printer en scanner hulp bij u thuis</h2>
          {/* Hier stond `prose prose-lg`, maar de typography-plugin is niet
              geïnstalleerd: die klassen deden niets. De leesmaat komt nu van
              .body-copy, en twee alinea's onder elkaar krijgen weer lucht. */}
          <div className="body-copy text-gray-600 [&>p+p]:mt-4">
            <p>Een printer die niet print, een scanner die niet scant, of een apparaat dat niet wil verbinden met uw computer, het zijn frustrerende problemen die uw dagelijkse werk verstoren. Onze HBO ICT-studenten kennen de gangbare merken, zoals HP, Canon, Epson en Brother.</p>
            <p>We installeren nieuwe printers, helpen bij papierstoringen, configureren draadloos printen via wifi, en stellen scan-naar-e-mail in. Alles bij u thuis, met duidelijke uitleg zodat u het voortaan zelf kunt. En als uw printer echt aan vervanging toe is, adviseren we u eerlijk welk model bij u past.</p>
          </div>
        </div>
      </section>

      <ServiceCrossLinks currentService="printer-scanner-hulp" serviceName="Printer & Scanner Hulp" />


      <AvailableInCities serviceLabel="Printerhulp" />
      {/* CTA */}
      <section className="cta-section-blue">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="cta-title mb-6">Printer of scanner problemen?</h2>
          <p className="text-xl text-blue-50 mb-10">Neem contact op en we komen vandaag of morgen al bij u langs</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={BUSINESS.PHONE_HREF} className="btn-cta-white" aria-label={`Bel ${BUSINESS.PHONE}`}>
              <Icon name="phone" className="w-6 h-6" strokeWidth={2} aria-hidden="true" />
              <span className="whitespace-nowrap">Bel <span translate="no">{BUSINESS.PHONE}</span></span>
            </a>
            <Link href="/afspraak-maken" className="btn-cta-dark">
              Afspraak maken
              <Icon name="arrow-right-short" className="w-6 h-6" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
