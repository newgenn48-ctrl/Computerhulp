import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { services } from '@/components/ServicesSection'
import { Icon } from '@/components/icons'
import HeroPhoto from '@/components/HeroPhoto'
import { BUSINESS, PRICING, OG_IMAGE } from '@/lib/constants'
import { HUB_TESTIMONIALS } from '@/lib/testimonials'
import TestimonialsSection from '@/components/sections/TestimonialsSection'

// Elke pagina onder app/diensten/. Houd gelijk aan lib/cities.ts -> services.
const ALL_TOPICS = [
  { slug: 'computer-laptop-hulp', label: 'Computer- en laptophulp (ook pc-hulp)' },
  { slug: 'computerhulp-senioren', label: 'Computerhulp voor senioren' },
  { slug: 'computercursus-ouderen', label: 'Computercursus en computerles voor ouderen' },
  { slug: 'printer-scanner-hulp', label: 'Printer en scanner' },
  { slug: 'email-hulp', label: 'E-mail instellen en op orde brengen' },
  { slug: 'wifi-internet-hulp', label: 'Wifi en internet' },
  { slug: 'smartphone-hulp-aan-huis', label: 'Smartphone en tablet' },
  { slug: 'tv-installatie', label: 'Tv installeren, ophangen en instellen' },
  { slug: 'smart-home-domotica', label: 'Smart home en domotica' },
  { slug: 'dataherstel-backup', label: 'Dataherstel en back-up' },
] as const

export const metadata: Metadata = {
  title: 'Alle computerhulpdiensten aan huis | Overzicht',
  description: `Alle computerhulpdiensten aan huis: laptop, wifi, printer, e-mail, smartphone, tv en smart home. Vaak op dezelfde dag of de volgende dag, ${PRICING.TRAVEL} voorrijkosten. Bel ${BUSINESS.PHONE}.`,

  openGraph: {
    images: OG_IMAGE,
    title: 'Alle computerhulpdiensten aan huis',
    description: `Computerhulp aan huis in ${BUSINESS.REGION}. Van laptophulp tot smarthome-installatie. Hulp komt vaak op dezelfde dag of de volgende dag, met flexibele afspraken.`,
    type: 'website',
    url: 'https://computerhulpzh.nl/diensten'},
  robots: {
    index: true,
    follow: true},
  alternates: {
    canonical: 'https://computerhulpzh.nl/diensten'}}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Computerhulpdiensten aan Huis Zuid-Holland',
  description: 'Overzicht van alle computerhulpdiensten aan huis in Zuid-Holland',
  itemListElement: services.map((service, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'Service',
      name: service.title,
      description: `${service.title} aan huis in Zuid-Holland. Professionele hulp bij u thuis.`,
      url: `https://computerhulpzh.nl${service.slug}`
    }
  }))
}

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
    }
  ]
}

export default function DienstenPage() {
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

      {/* Premium Hero with Photo Background */}
      <section className="relative bg-white overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <HeroPhoto
            src="/hero-tafel.webp"
            desktopOnly
            alt="HBO ICT-student legt aan de keukentafel iets uit op de laptop aan een oudere klant"
          />
          {/* Geen waas meer op de telefoon: daar is geen achtergrondfoto om
              te dempen, de sectie is er zelf al wit. */}
          <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-white via-white/80 to-transparent" />
          <div className="absolute inset-0 hidden md:block bg-gradient-to-b from-white/30 via-transparent to-white/60" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-32 pb-16 lg:pb-20">
          <div className="max-w-2xl">
            <p className="section-eyebrow">Alle diensten · <span className="whitespace-nowrap">Zuid-Holland</span></p>
            <h1 className="section-title-lg">
              Waar wij u thuis mee helpen
            </h1>

            <p className="section-subtitle mb-8 max-w-xl">
              Heeft u hulp nodig met uw digitale apparaten? Van computer tot wifi, van printer tot smart home, we helpen met <strong className="text-gray-900 font-semibold">alles rondom uw apparaten</strong>, bij u thuis.
            </p>

            {/* CTA Buttons, phone primary */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={BUSINESS.PHONE_HREF} className="btn-primary" aria-label={`Bel ${BUSINESS.PHONE}`}>
                <Icon name="phone" className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                <span className="whitespace-nowrap">Bel <span translate="no">{BUSINESS.PHONE}</span></span>
              </a>
              <Link href="/afspraak-maken" className="btn-secondary">
                Afspraak maken
                <Icon name="arrow-right-short" className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>

            {/* Op de telefoon staat de foto los onder de tekst in plaats van
                als waas erachter: zo is hij echt te zien. Boven 768px is
                dezelfde foto de achtergrond hierboven. */}
            <Image
              src="/hero-tafel-los.webp"
              alt="HBO ICT-student legt aan de keukentafel iets uit op de laptop aan een oudere klant"
              width={1000}
              height={750}
              sizes="100vw"
              className="hero-photo-loose"
            />
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="panel-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 panel panel-pad">
          <div className="text-center mb-12">
            <h2 className="section-title">Kies uw onderwerp</h2>
            <p className="section-subtitle max-w-2xl mx-auto">
              Klik op het onderwerp dat het dichtst bij uw vraag komt
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service, idx) => (
              <Link
                key={idx}
                href={service.slug}
                className="group card-bezel flex flex-col"
              >
                <article className="card-bezel-inner flex flex-col h-full">
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors leading-tight">
                    {service.title}
                  </h3>
                  {/* Features */}
                  <ul className="space-y-2 mb-4 flex-1">
                    {service.features.slice(0, 3).map((feature, fidx) => (
                      <li key={fidx} className="flex items-start gap-2 text-sm sm:text-base text-gray-700">
                        <Icon name="check" className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" strokeWidth={2} aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <span className="inline-flex items-center gap-2.5 text-sm font-semibold text-blue-700">
                    Bekijk deze hulp
                    <span
                      className="w-7 h-7 rounded-full bg-blue-50 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      <Icon name="arrow-right-short" className="w-4 h-4" strokeWidth={2.5} />
                    </span>
                  </span>
                </div>
                </article>
              </Link>
            ))}
          </div>

          {/* Alle onderwerpen. Zorgt dat elke dienstenpagina vanaf hier
              bereikbaar is - acht ervan kregen voorheen geen enkele link. */}
          <div className="mt-12 pt-10 border-t border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Alle hulponderwerpen</h3>
            <p className="text-gray-600 mb-5">Zoekt u iets specifieks? Hier staat alles op een rij.</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-1">
              {ALL_TOPICS.map(topic => (
                <li key={topic.slug}>
                  <Link
                    href={`/diensten/${topic.slug}`}
                    className="group flex items-center gap-2 min-h-[44px] text-blue-700 hover:text-blue-800 font-medium"
                  >
                    <Icon name="arrow-right-short" className="w-4 h-4 flex-shrink-0 transition-transform group-hover:translate-x-0.5" strokeWidth={2} aria-hidden="true" />
                    {topic.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Testimonials, social proof voor verdere conversie */}
      <TestimonialsSection
        testimonials={HUB_TESTIMONIALS}
        subtitle={<>Ervaringen van klanten uit heel {BUSINESS.REGION}</>}
      />

      {/* SEO Content */}
      <section className="py-12 lg:py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title mb-6">
            Computerhulp aan huis in {BUSINESS.REGION}
          </h2>
          <div>
            <p className="body-copy text-gray-700 mb-4">
              Zoekt u betrouwbare <strong>computerhulp aan huis</strong>? We helpen particulieren en kleine ondernemers in heel {BUSINESS.REGION} met alles rondom hun apparaten. Van computer- en laptophulp tot wifi-installatie, van printerproblemen tot smart-home-oplossingen.
            </p>
            <p className="body-copy text-gray-700 mb-4">
              Onze HBO ICT-studenten komen bij u thuis en helpen u ter plekke met uw technische probleem. Trage computer, internetproblemen, e-mailinstellingen of smartphone-hulp, we helpen vakkundig en persoonlijk, in gewone taal.
            </p>
            <p className="body-copy text-gray-700">
              Elke dienst voor hetzelfde transparante tarief van {PRICING.PER_QUARTER} per kwartier, met slechts {PRICING.TRAVEL} voorrijkosten. Bel <a href={BUSINESS.PHONE_HREF} translate="no" className="text-link whitespace-nowrap">{BUSINESS.PHONE}</a> en we komen bij u langs.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="cta-section-blue" aria-label="Contact opnemen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="cta-title mb-6">Hulp nodig met computer of techniek?</h2>
          <p className="text-xl text-blue-50 mb-10 max-w-2xl mx-auto">
            Bel ons of maak een afspraak, we helpen u graag met uw computerprobleem.
          </p>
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
