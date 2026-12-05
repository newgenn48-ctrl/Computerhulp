import Link from 'next/link'
import { Metadata } from 'next'
import { Icon } from '@/components/icons'
import { BUSINESS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Pagina niet gevonden (404)',
  description: 'De pagina die u zoekt bestaat niet. Ga terug naar de homepage of neem contact met ons op.',
  /* Zonder deze regel erfde de 404 "index, follow" uit de layout, naast de
     "noindex" die Next.js zelf toevoegt: twee tegenstrijdige robots-tags. */
  robots: { index: false, follow: true },
}

const POPULAIR = [
  { href: '/computerhulp-aan-huis', label: 'Computerhulp aan huis' },
  { href: '/student-aan-huis', label: 'Student aan huis' },
  { href: '/diensten', label: 'Alle diensten' },
  { href: '/tarieven', label: 'Tarieven' },
]

export default function NotFound() {
  return (
    /* Geen breadcrumb op de 404, dus deze pagina houdt de vaste header zelf
       vrij (pt-28), net als de andere pagina's zonder breadcrumb. */
    <section className="panel-section pt-28 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 panel panel-pad text-center">
        <p className="section-eyebrow">Foutmelding 404</p>

        <h1 className="section-title text-center">Deze pagina bestaat niet</h1>

        <p className="section-subtitle max-w-xl mx-auto mb-8">
          De pagina is verplaatst of het adres klopt niet helemaal. Bel ons gerust, of kijk verder via de homepage.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <a href={BUSINESS.PHONE_HREF} translate="no" className="btn-primary" aria-label={`Bel ${BUSINESS.PHONE}`}>
            <Icon name="phone" className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
            Bel {BUSINESS.PHONE}
          </a>
          <Link href="/" className="btn-secondary">
            <Icon name="home" className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
            Terug naar de homepage
          </Link>
        </div>

        <div className="border-t border-gray-100 pt-6">
          <h2 className="text-base font-semibold text-gray-900 mb-2">Veelbezochte pagina&apos;s</h2>
          <ul className="flex flex-wrap justify-center gap-x-6">
            {POPULAIR.map((p) => (
              <li key={p.href}>
                <Link
                  href={p.href}
                  className="inline-flex items-center min-h-[44px] font-medium text-blue-700 underline-offset-4 hover:underline"
                >
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
