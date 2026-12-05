import { Metadata } from 'next'
import Link from 'next/link'
import { Icon } from '@/components/icons'
import Image from 'next/image'
import HeroPhoto from '@/components/HeroPhoto'
import TestimonialsCarousel from '@/components/TestimonialsCarousel'
import { cities, cityCount, villages, TOP_CITIES } from '@/lib/cities'
import { hubRegions, regionWithArticle } from '@/lib/regions'
import LocationSearch from '@/components/LocationSearch'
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

export const metadata: Metadata = {
  title: `Computerhulp aan huis in ${cityCount} plaatsen | Alle locaties`,
  description: `Computerhulp aan huis in heel ${BUSINESS.REGION}. Bekijk alle ${cityCount} plaatsen waar wij actief zijn. Van Den Haag tot Dordrecht. Bel ${BUSINESS.PHONE}.`,
  openGraph: {
    images: OG_IMAGE,
    title: `Computerhulp aan huis in ${cityCount} plaatsen | Alle locaties`,
    description: `Computerhulp aan huis in heel Zuid-Holland. Bekijk alle ${cityCount} plaatsen waar wij actief zijn.`,
    type: 'website',
    url: 'https://computerhulpzh.nl/locaties'
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: 'https://computerhulpzh.nl/locaties'
  }
}

const breadcrumbData = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://computerhulpzh.nl' },
    { '@type': 'ListItem', position: 2, name: 'Locaties', item: 'https://computerhulpzh.nl/locaties' }
  ]
}

const localBusinessData = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  // Stond hier met de hand ingetypt: eigen ID-tekst, eigen naam, eigen
  // beschrijving en eigen e-mailadres. Dat is hetzelfde bedrijf als op de
  // homepage, dus het hoort uit dezelfde constanten te komen.
  '@id': BUSINESS_ENTITY_ID,
  name: BUSINESS.NAME,
  description: BUSINESS_DESCRIPTION,
  url: BUSINESS.URL,
  sameAs: [BUSINESS.GBP_URL, BUSINESS.TRUSTPILOT_URL],
  telephone: BUSINESS.PHONE_INTL,
  email: BUSINESS.EMAIL,
  logo: `${BUSINESS.URL}/logo.png`,
  image: BUSINESS_IMAGES,
  address: {
    '@type': 'PostalAddress',
    addressRegion: BUSINESS.REGION,
    addressCountry: BUSINESS.COUNTRY
  },
  geo: BUSINESS_GEO,
  areaServed: {
    '@type': 'State',
    name: 'Zuid-Holland',
    containsPlace: [
      ...TOP_CITIES.map((c) => ({ '@type': 'City', name: c.name })),
    ]
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: HOURS.OPEN,
      closes: HOURS.CLOSE
    }
  ],
  priceRange: '€€'
}

// Group cities by first letter
const groupedCities = cities.reduce((acc, city) => {
  const letter = city.name[0].toUpperCase()
  if (!acc[letter]) acc[letter] = []
  acc[letter].push(city)
  return acc
}, {} as Record<string, typeof cities>)

const sortedLetters = Object.keys(groupedCities).sort()

// Featured cities (largest/most popular)
const featuredCities = ['den-haag', 'rotterdam', 'leiden', 'delft', 'zoetermeer', 'dordrecht', 'gouda', 'alphen-aan-den-rijn']

// Zoeklijst: gemeenten en dorpen samen, zodat 'Naaldwijk' naar Westland leidt
const searchPlaces = [
  ...cities.map((c) => ({ slug: c.slug, name: c.name })),
  ...villages.map((v) => ({
    slug: v.slug,
    name: v.name,
    municipality: v.municipality,
    municipalityName: cities.find((c) => c.slug === v.municipality)?.name,
  })),
]

export default function LocatiesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessData) }} />

      {/* Hero Section */}
      <section className="relative min-h-[70vh] bg-white overflow-hidden">
        <div className="absolute inset-0">
          <HeroPhoto
            src="/hero-tafel.webp"
            desktopOnly
            alt="HBO-student legt aan de keukentafel iets uit op de laptop aan een oudere klant"
          />
          {/* Geen waas meer op de telefoon: daar is geen achtergrondfoto om
              te dempen, de sectie is er zelf al wit. */}
          <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-white via-white/85 to-transparent" />
          <div className="absolute inset-0 hidden md:block bg-gradient-to-b from-white/40 via-transparent to-white/70" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-32 pb-20 min-h-[70vh] flex items-center">
          <div className="max-w-2xl">
            <span className="eyebrow">Werkgebied · Zuid-Holland</span>
            <h1 className="section-title-lg">
              Computerhulp aan huis in <span className="text-blue-600">uw woonplaats</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-xl">
              Wij komen in <strong className="text-gray-900">{cityCount} plaatsen</strong> in <strong className="text-gray-900">{BUSINESS.REGION}</strong>, en in de dorpen daartussen. {PRICING.TRAVEL} voorrijkosten, meestal binnen 24 uur bij u thuis.
            </p>
            <LocationSearch places={searchPlaces} />
            <div className="flex flex-wrap gap-4 mt-8">
              <a href={BUSINESS.PHONE_HREF} className="btn-primary" aria-label={`Bel ${BUSINESS.PHONE}`}>
                <Icon name="phone" className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                <span className="whitespace-nowrap">Bel <span translate="no">{BUSINESS.PHONE}</span></span>
              </a>
              <Link href="/afspraak-maken" className="btn-secondary">
                Afspraak maken
                <Icon name="arrow-right-short" className="w-5 h-5" strokeWidth={2} />
              </Link>
            </div>

            {/* Op de telefoon staat de foto los onder de tekst in plaats van
                als waas erachter: zo is hij echt te zien. Boven 768px is
                dezelfde foto de achtergrond hierboven. */}
            <Image
              src="/hero-tafel-los.webp"
              alt="HBO-student legt aan de keukentafel iets uit op de laptop aan een oudere klant"
              width={1000}
              height={750}
              sizes="100vw"
              className="hero-photo-loose"
            />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-10 border-b border-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Kolombreedte in rem: bij normale tekst twee naast elkaar, bij
              tekst op 200% één kolom. Met vaste twee kolommen liep "€12,50"
              op een telefoon 100px buiten het scherm. */}
          <div className="grid grid-cols-[repeat(auto-fit,minmax(8rem,1fr))] md:grid-cols-4 gap-x-4 gap-y-8 sm:gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">{cities.length}</div>
              <div className="text-gray-600">Gemeenten</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">{villages.length}</div>
              <div className="text-gray-600">Dorpen en kernen</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">{PRICING.TRAVEL}</div>
              <div className="text-gray-600">Voorrijkosten</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">7 dagen</div>
              <div className="text-gray-600">Per week bereikbaar</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cities */}
      <section className="panel-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 panel panel-pad">
          <div className="text-center mb-12">
            <h2 className="section-title">Populaire locaties</h2>
            <p className="text-lg text-gray-600">Onze meest gevraagde werkgebieden</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCities.map(slug => {
              const city = cities.find(c => c.slug === slug)
              if (!city) return null
              return (
                <Link
                  key={slug}
                  href={`/computerhulp-aan-huis-${slug}`}
                  className="group bg-white rounded-2xl p-6 border border-gray-200 hover:border-blue-300 hover:shadow-lg transition duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                      <Icon name="location-pin" className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" strokeWidth={2} />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{city.name}</h3>
                      <p className="text-sm text-gray-500">Computerhulp aan huis</p>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* All Cities A-Z */}
      <section className="panel-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 panel panel-pad">
          {/* Regio's boven de A-Z-lijst: zeven blokken zijn sneller te overzien
              dan 51 plaatsen, en het haalt de plaatspagina's een klik
              dichter bij de homepage. */}
          <div className="text-center mb-8">
            <p className="section-eyebrow">Per regio</p>
            <h2 className="section-title">Waar wij komen in {BUSINESS.REGION}</h2>
            <p className="section-subtitle max-w-2xl mx-auto">
              Kies uw regio voor alle plaatsen daarbinnen.
            </p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-16">
            {hubRegions.map(region => (
              <li key={region.slug} className="card-bezel">
                <Link href={`/regio/${region.slug}`} className="group card-bezel-inner block p-4">
                  <span className="flex items-center gap-2 font-bold text-gray-900 text-lg group-hover:text-blue-700 transition-colors">
                    <Icon name="location-pin" className="w-5 h-5 text-blue-600 flex-shrink-0" strokeWidth={2} aria-hidden="true" />
                    <span className="min-w-0 truncate">Computerhulp in {regionWithArticle(region.name)}</span>
                  </span>
                  <span className="block body-copy text-gray-600 mt-1">
                    {region.cities.length} plaatsen, waaronder {region.cities.slice(0, 3).map(c => c.name).join(', ')}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="text-center mb-12">
            <h2 className="section-title">Alle locaties A-Z</h2>
            <p className="section-subtitle">Klik op uw plaats voor meer informatie</p>
          </div>

          {/* Letter navigation */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {sortedLetters.map(letter => (
              <a
                key={letter}
                href={`#letter-${letter}`}
                className="w-11 h-11 flex items-center justify-center bg-gray-100 hover:bg-blue-600 hover:text-white rounded-lg font-semibold text-gray-700 transition-colors"
              >
                {letter}
              </a>
            ))}
          </div>

          {/* Cities by letter */}
          <div className="space-y-12">
            {sortedLetters.map(letter => (
              <div key={letter} id={`letter-${letter}`} className="scroll-mt-24">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 pb-2 border-b border-gray-200">{letter}</h3>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {groupedCities[letter].map(city => (
                    <div key={city.slug} className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 transition-colors group">
                      <Icon name="location-pin" className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors flex-shrink-0" strokeWidth={2} />
                      <span className="flex flex-col min-w-0">
                        <Link href={`/computerhulp-aan-huis-${city.slug}`} className="flex items-center min-h-[44px] text-gray-700 group-hover:text-blue-600 transition-colors">
                          {city.name}
                        </Link>
                        {/* Ook de student-variant bereikbaar maken: die kreeg tot nu toe geen interne links */}
                        <Link href={`/student-aan-huis-${city.slug}`} className="flex items-center min-h-[32px] text-sm text-gray-500 hover:text-blue-600 transition-colors">
                          Student aan huis {city.name}
                        </Link>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials, geograpfische social proof */}
      <section className="panel-section" aria-labelledby="locations-testimonials-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 panel panel-pad">
          <header className="text-center mb-12">
            <h2 id="locations-testimonials-heading" className="section-title">Recent geholpen in {BUSINESS.REGION}</h2>
            <p className="section-subtitle">Ervaringen van klanten uit de regio</p>
            <p className="text-sm text-gray-500 mt-2 lg:hidden">Schuif opzij voor meer ervaringen</p>
          </header>
          <TestimonialsCarousel testimonials={HUB_TESTIMONIALS} />
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section-blue">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="cta-title mb-6">
            Staat uw plaats er niet bij?
          </h2>
          <p className="text-xl text-blue-50 mb-10">
            Wij zijn actief in heel {BUSINESS.REGION}. Neem contact op en we kijken wat we voor u kunnen betekenen.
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
