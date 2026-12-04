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
  title: 'Wifi- en internethulp aan huis | Bereik in het hele huis',
  description: `Wifi-problemen? Slecht bereik, traag of geen verbinding? Wij komen bij u thuis in ${BUSINESS.REGION} en lossen het op. ${PRICING.TRAVEL} voorrijkosten. Bel ${BUSINESS.PHONE}.`,

  openGraph: {
    images: OG_IMAGE,
    title: 'Wifi- en internethulp aan huis',
    description: `Wifi problemen? Slecht bereik, traag internet of geen verbinding? We komen bij u thuis in ${BUSINESS.REGION}. Meestal binnen 24 uur geholpen.`,
    type: 'website',
    url: 'https://computerhulpzh.nl/diensten/wifi-internet-hulp'},
  alternates: {
    canonical: 'https://computerhulpzh.nl/diensten/wifi-internet-hulp'},
  robots: { index: true, follow: true }}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Wifi & Internet Hulp',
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
  description: 'Professionele wifi en internet hulp aan huis. Router installatie, bereik verbeteren, netwerkproblemen oplossen. We komen bij u thuis in Zuid-Holland.'
}

const breadcrumbData = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://computerhulpzh.nl' },
    { '@type': 'ListItem', position: 2, name: 'Diensten', item: 'https://computerhulpzh.nl/diensten' },
    { '@type': 'ListItem', position: 3, name: 'Wifi & Internet Hulp', item: 'https://computerhulpzh.nl/diensten/wifi-internet-hulp' }
  ]
}

const faqData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'Hoe verbeter ik mijn wifi-bereik?', acceptedAnswer: { '@type': 'Answer', text: 'We analyseren uw situatie en adviseren de beste oplossing: router verplaatsen, wifi-versterker, meshsysteem of powerline-adapters.' } },
    { '@type': 'Question', name: 'Kunnen jullie mijn nieuwe router installeren?', acceptedAnswer: { '@type': 'Answer', text: 'Ja, we installeren alle merken routers en zorgen dat al uw apparaten weer verbonden zijn.' } },
    { '@type': 'Question', name: 'Waarom is mijn internet zo traag?', acceptedAnswer: { '@type': 'Answer', text: 'Dit kan vele oorzaken hebben: slechte routerpositie, te veel apparaten, oude router, storing van buren, of een providerprobleem. We onderzoeken dit en lossen het op.' } },
    { '@type': 'Question', name: 'Kunnen jullie mijn wifi-netwerk opnieuw beveiligen?', acceptedAnswer: { '@type': 'Answer', text: 'Ja, we beveiligen uw wifi-netwerk opnieuw en zorgen dat al uw apparaten weer verbinding maken.' } },
    { '@type': 'Question', name: 'Helpen jullie ook met bekabeld internet?', acceptedAnswer: { '@type': 'Answer', text: 'Ja, we leggen ook netwerkkabels aan en installeren switches voor een stabielere verbinding, bijvoorbeeld voor gaming of thuiswerken.' } }
  ]
}

const services = [
  'Nieuwe router installeren en configureren',
  'Wifi-bereik verbeteren met meshsysteem',
  'Alle apparaten op wifi aansluiten',
  'Wifi-netwerk beveiligen',
  'Netwerk beveiligen',
  'Gastnetwerk voor bezoekers instellen',
  'Traag internet diagnosticeren',
  'Netwerkkabels aanleggen',
]

const faqs = [
  { question: 'Hoe verbeter ik mijn wifi-bereik in huis?', answer: 'We analyseren uw situatie en adviseren de beste oplossing: router verplaatsen, wifi-versterker, meshsysteem of powerline-adapters. Vaak is een combinatie het meest effectief.' },
  { question: 'Kunnen jullie mijn nieuwe router installeren?', answer: 'Ja, we installeren alle merken routers en zorgen dat al uw apparaten weer verbonden zijn. We stellen ook de beveiliging en optimale instellingen in.' },
  { question: 'Waarom is mijn internet zo traag?', answer: 'Dit kan vele oorzaken hebben: slechte routerpositie, te veel apparaten, oude router, storing van buren, of een providerprobleem. We onderzoeken dit en lossen het op.' },
  { question: 'Kunnen jullie mijn wifi-netwerk opnieuw beveiligen?', answer: 'Ja, we beveiligen uw wifi-netwerk opnieuw en zorgen dat al uw apparaten weer verbinding maken.' },
  { question: 'Helpen jullie ook met bekabeld internet?', answer: 'Ja, we leggen ook netwerkkabels aan en installeren switches voor een stabielere verbinding, bijvoorbeeld voor gaming of thuiswerken.' }
]

export default function WifiInternetHulpPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />

      {/* Hero - Split Layout */}
      <Hero
        imageSrc="/dienst-wifi-16x9.webp"
        imageLooseMobile="/dienst-wifi-los.webp"
        imageAlt="Student sluit de wifi-router aan terwijl de bewoonster meekijkt"
        ariaLabel="Wifi & Internet aan huis hero"
        eyebrow={<>Wifi & Internet · {BUSINESS.REGION}</>}
        title={<><span className="hero-highlight">Wifi</span>- en internethulp aan huis</>}
        descriptions={[
          <>Heeft u hulp nodig bij uw wifi of internet? Slecht bereik of traag internet? Vaak ligt het aan de router of aan de plek waar die staat, en dat is meestal snel op te lossen.</>,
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
            <p className="section-subtitle">De wifi-klussen die we dagelijks oplossen, bij u thuis.</p>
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
            <p className="section-subtitle">Over wifi en internet hulp aan huis</p>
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
          <h2 className="content-title mb-4">Wifi en internet problemen vakkundig opgelost</h2>
          {/* Hier stond `prose prose-lg`, maar de typography-plugin is niet
              geïnstalleerd: die klassen deden niets. De leesmaat komt nu van
              .body-copy, en twee alinea's onder elkaar krijgen weer lucht. */}
          <div className="body-copy text-gray-600 [&>p+p]:mt-4">
            <p>Slecht wifi-bereik, traag internet of apparaten die steeds de verbinding verliezen, het zijn problemen die in bijna elk huishouden voorkomen. De oorzaak kan vari&euml;ren van een verkeerd geplaatste router tot een verouderd netwerk of storing van buitenaf.</p>
            <p>Onze HBO-studenten analyseren uw situatie ter plekke en bieden een passende oplossing: router herplaatsen, een wifi-versterker of meshsysteem installeren, of uw netwerk helemaal opnieuw configureren. We zorgen dat al uw apparaten, van laptop en telefoon tot smart-tv en printer, stabiel verbonden zijn.</p>
            <p>Wilt u wifi laten installeren of een heel thuisnetwerk laten aanleggen, dan doen we dat ook: we kiezen de plek van de router, leggen zo nodig een kabel weg en stellen het netwerk in met een naam en wachtwoord die u kunt onthouden. U krijgt ze op papier mee, zodat u later niet hoeft te zoeken.</p>
          </div>
        </div>
      </section>

      <ServiceCrossLinks currentService="wifi-internet-hulp" serviceName="Wifi & Internet Hulp" />


      <AvailableInCities serviceLabel="Wifi-hulp" />
      {/* CTA */}
      <section className="cta-section-blue">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="cta-title mb-6">Wifi-problemen?</h2>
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
