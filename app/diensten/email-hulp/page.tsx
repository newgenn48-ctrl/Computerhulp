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
  title: 'E-mailhulp aan huis | Outlook, Gmail en meer',
  description: `E-mail problemen? Niet meer kunnen inloggen of mailbox vol? Wij komen bij u thuis in ${BUSINESS.REGION}. ${PRICING.TRAVEL} voorrijkosten. Bel ${BUSINESS.PHONE}.`,
  openGraph: {
    images: OG_IMAGE,
    title: 'E-mailhulp aan huis',
    description: `E-mail problemen? Niet meer kunnen inloggen? We komen bij u thuis in ${BUSINESS.REGION}. Vaak op dezelfde dag of de volgende dag, met flexibele afspraken.`,
    type: 'website',
    url: 'https://computerhulpzh.nl/diensten/email-hulp'},
  alternates: {
    canonical: 'https://computerhulpzh.nl/diensten/email-hulp'},
  robots: { index: true, follow: true }}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'E-mail Hulp',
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
  description: 'Professionele e-mail hulp aan huis. Alle e-mailprogramma\'s configureren en problemen oplossen. We komen bij u thuis in Zuid-Holland.'
}

const breadcrumbData = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://computerhulpzh.nl' },
    { '@type': 'ListItem', position: 2, name: 'Diensten', item: 'https://computerhulpzh.nl/diensten' },
    { '@type': 'ListItem', position: 3, name: 'E-mail Hulp', item: 'https://computerhulpzh.nl/diensten/email-hulp' }
  ]
}

const faqData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'Ik kan niet meer inloggen op mijn e-mail. Helpen jullie?', acceptedAnswer: { '@type': 'Answer', text: 'Ja, we helpen u weer toegang te krijgen tot uw e-mail bij alle providers. We zorgen ook dat uw account weer veilig is.' } },
    { '@type': 'Question', name: 'Helpen jullie ook met e-mail op mijn telefoon?', acceptedAnswer: { '@type': 'Answer', text: 'Ja, we stellen uw e-mail in op al uw apparaten: computer, laptop, tablet en telefoon. Zo heeft u overal toegang tot uw mail.' } },
    { '@type': 'Question', name: 'Mijn mailbox is vol, wat nu?', acceptedAnswer: { '@type': 'Answer', text: 'We helpen u uw mailbox op te ruimen door oude en onnodige e-mails te verwijderen. Ook kunnen we uw opslag uitbreiden of e-mails archiveren.' } },
    { '@type': 'Question', name: 'Ik krijg veel spam, kunnen jullie dat stoppen?', acceptedAnswer: { '@type': 'Answer', text: 'We configureren uw spamfilter optimaal en leren u hoe u spam kunt herkennen en blokkeren. Bij ernstige gevallen kunnen we extra maatregelen nemen.' } },
    { '@type': 'Question', name: 'Kan ik mijn oude e-mails overzetten naar een nieuw e-mailadres?', acceptedAnswer: { '@type': 'Answer', text: 'Ja, we kunnen e-mails, contacten en agenda\'s migreren naar een nieuw e-mailadres, ongeacht de provider.' } }
  ]
}

const services = [
  'E-mail instellen op computer, tablet en telefoon',
  'Outlook of Gmail configureren',
  'Weer toegang tot uw e-mail',
  'Spam en ongewenste mail filteren',
  'Volle mailbox opruimen',
  'Mail migreren naar andere provider',
  'Afwezigheid of handtekening instellen',
  'Mail-archief maken',
]

const faqs = [
  { question: 'Ik kan niet meer inloggen op mijn e-mail. Helpen jullie?', answer: 'Ja, we helpen u weer toegang te krijgen tot uw e-mail bij alle providers. We zorgen ook dat uw account weer veilig is.' },
  { question: 'Helpen jullie ook met e-mail op mijn telefoon?', answer: 'Ja, we stellen uw e-mail in op al uw apparaten: computer, laptop, tablet en telefoon. Zo heeft u overal toegang tot uw mail.' },
  { question: 'Mijn mailbox is vol, wat nu?', answer: 'We helpen u uw mailbox op te ruimen door oude en onnodige e-mails te verwijderen. Ook kunnen we uw opslag uitbreiden of e-mails archiveren.' },
  { question: 'Ik krijg veel spam, kunnen jullie dat stoppen?', answer: 'We configureren uw spamfilter optimaal en leren u hoe u spam kunt herkennen en blokkeren. Bij ernstige gevallen kunnen we extra maatregelen nemen.' },
  { question: 'Kan ik mijn oude e-mails overzetten naar een nieuw e-mailadres?', answer: 'Ja, we kunnen e-mails, contacten en agenda\'s migreren naar een nieuw e-mailadres, ongeacht de provider.' }
]

export default function EmailHulpPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />

      {/* Hero - Split Layout */}
      <Hero
        imageSrc="/dienst-email-16x9.webp"
        imageLooseMobile="/dienst-email-los.webp"
        imageAlt="Student legt aan tafel de e-mail uit terwijl de oudere man zelf typt"
        ariaLabel="E-mail hulp aan huis hero"
        eyebrow={<>E-mail hulp · <span className="whitespace-nowrap">{BUSINESS.REGION}</span></>}
        title={<><span className="hero-highlight">E-mailhulp</span> aan huis</>}
        descriptions={[
          <>Heeft u hulp nodig bij uw e-mail? Niet meer kunnen inloggen, volle mailbox of spam die maar blijft komen? We stellen alles opnieuw in. <strong>De meeste problemen worden binnen de minimale afname opgelost</strong>.</>,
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
            <p className="section-subtitle">E-mailklussen die we regelmatig oplossen.</p>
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
            <p className="section-subtitle">Over e-mail hulp aan huis</p>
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
          <h2 className="content-title mb-4">E-mailproblemen snel en vakkundig opgelost</h2>
          {/* Hier stond `prose prose-lg`, maar de typography-plugin is niet
              geïnstalleerd: die klassen deden niets. De leesmaat komt nu van
              .body-copy, en twee alinea's onder elkaar krijgen weer lucht. */}
          <div className="body-copy text-gray-600 [&>p+p]:mt-4">
            <p>E-mail is voor veel mensen het belangrijkste communicatiemiddel. Als uw e-mail niet werkt, u niet meer kunt inloggen, of u overspoeld wordt met spam, dan kan dat enorm veel stress opleveren. Onze HBO ICT-studenten helpen u met alle e-mailproviders: Outlook, Gmail, Yahoo, Ziggo, KPN en meer.</p>
            <p>We stellen uw e-mail in op al uw apparaten, computer, laptop, tablet en telefoon, zodat u overal bij uw berichten kunt. Ook helpen we met het migreren van e-mails naar een nieuwe provider, het opruimen van een volle mailbox, en het instellen van goede spam-filters. Alles bij u thuis, met duidelijke uitleg.</p>
          </div>
        </div>
      </section>

      <ServiceCrossLinks currentService="email-hulp" serviceName="E-mail Hulp" />


      <AvailableInCities serviceLabel="E-mailhulp" />
      {/* CTA */}
      <section className="cta-section-blue">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="cta-title mb-6">E-mailproblemen?</h2>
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
