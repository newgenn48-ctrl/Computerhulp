import Link from 'next/link'
import { Icon } from '@/components/icons'
import { BUSINESS, PRICING } from '@/lib/constants'
import { cityCount } from '@/lib/cities'

interface LocalCitiesSectionProps {
  /** 'computerhulp-aan-huis' of 'student-aan-huis' bepaalt waar de kaarten naartoe linken. */
  pagePrefix?: 'computerhulp-aan-huis' | 'student-aan-huis'
  title?: string
  eyebrow?: string
  /** Uit op de homepage: daar staat bewust geen bedrag (besluit eigenaar, 3 dec 2026). */
  showPrice?: boolean
}

/**
 * Zes plaatsen als kaarten met elk een eigen zin. Eén regel per stad zegt
 * de bezoeker "ja, hier ook" en geeft Google een echte link met context in
 * plaats van een chip met alleen een naam. De volgorde is de volgorde van
 * de zoekvraag: Den Haag en Rotterdam voorop.
 */
const CITY_CARDS = [
  { slug: 'den-haag', name: 'Den Haag', text: 'Van Scheveningen tot Leidschenveen: hulp bij computer, wifi en printer aan huis.' },
  { slug: 'rotterdam', name: 'Rotterdam', text: 'In alle wijken van Rotterdam, ook Hillegersberg, Ommoord en Hoogvliet.' },
  { slug: 'leiden', name: 'Leiden', text: 'Rustige uitleg aan huis in Leiden, Oegstgeest en Leiderdorp.' },
  { slug: 'delft', name: 'Delft', text: 'Computerhulp aan huis in Delft en Pijnacker, ook in de avond.' },
  { slug: 'zoetermeer', name: 'Zoetermeer', text: 'Hulp bij laptop, tablet en internet in heel Zoetermeer.' },
  { slug: 'dordrecht', name: 'Dordrecht', text: 'Aan huis in Dordrecht, Zwijndrecht en de Drechtsteden.' },
] as const

export default function LocalCitiesSection({
  pagePrefix = 'computerhulp-aan-huis',
  title = 'Snel naar computerhulp in uw woonplaats',
  eyebrow = 'Computerhulp per plaats',
  showPrice = true,
}: LocalCitiesSectionProps) {
  const label = pagePrefix === 'student-aan-huis' ? 'Student aan huis' : 'Computerhulp aan huis'

  return (
    <section className="panel-section" aria-labelledby="local-cities-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="panel panel-pad">
          <header className="mb-8">
            <p className="section-eyebrow">{eyebrow}</p>
            <h2 id="local-cities-heading" className="section-title">{title}</h2>
            <p className="section-subtitle">
              We helpen in heel {BUSINESS.REGION}, {cityCount} plaatsen{showPrice ? `, overal ${PRICING.TRAVEL} voorrijkosten` : ''}. Deze plaatsen worden het vaakst gezocht.
            </p>
          </header>

          {/* Tegels met de plaatsnaam groot en het soort hulp klein erboven
              (3 dec 2026). De kaarten hiervoor herhaalden zes keer
              "Computerhulp aan huis ..." als kop en waren op de telefoon zes
              volle schermbreedtes hoog. De linktekst is nog steeds
              "Computerhulp aan huis Den Haag": beide regels staan in de link.
              De zin per stad blijft voor wie hem leest en voor Google, maar
              valt op de telefoon weg zodat er twee tegels naast elkaar passen. */}
          <div className="grid grid-tegels sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
            {CITY_CARDS.map((c) => (
              <Link key={c.slug} href={`/${pagePrefix}-${c.slug}`} className="group place-tile">
                {/* Op de telefoon staat de plaatsnaam boven: daar loopt het
                    label over twee regels en drukte het de naam weg. In de
                    broncode blijft het label eerst, dus de linktekst blijft
                    "Computerhulp aan huis Den Haag". */}
                <span className="block order-2 sm:order-none text-[13px] sm:text-sm font-semibold text-blue-700 mt-1 sm:mt-0 leading-snug">{label}</span>
                <span className="block order-1 sm:order-none font-bold text-gray-900 text-lg sm:text-2xl leading-tight sm:mt-0.5 break-words group-hover:text-blue-700 transition-colors">
                  {c.name}
                </span>
                <span className="hidden sm:block text-base text-gray-600 mt-1.5 leading-snug">{c.text}</span>
                <span className="absolute right-4 top-1/2 -translate-y-1/2 hidden sm:flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-600 group-hover:text-white" aria-hidden="true">
                  <Icon name="arrow-right-short" className="w-5 h-5" strokeWidth={2} />
                </span>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/locaties" className="btn-secondary">
              Bekijk alle {cityCount} plaatsen
              <Icon name="arrow-right-short" className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
