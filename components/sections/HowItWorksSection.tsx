import Link from 'next/link'
import { Icon } from '@/components/icons'
import { BUSINESS } from '@/lib/constants'

interface HowItWorksSectionProps {
  title?: string
  background?: 'white' | 'gray'
}

const steps = [
  {
    step: '1',
    title: 'Bel of plan online',
    desc: 'Vertel kort wat er niet werkt. U hoeft geen technische termen te kennen.',
  },
  {
    step: '2',
    title: 'We kiezen een rustig moment',
    desc: 'We spreken af wanneer we langskomen en wat u kunt verwachten. Meestal binnen 24 uur.',
  },
  {
    step: '3',
    title: 'We helpen aan uw eigen tafel',
    desc: 'We kijken mee op uw eigen apparaat en lossen het probleem stap voor stap op.',
  },
  {
    step: '4',
    title: 'Samen controleren',
    desc: 'We testen of alles werkt en leggen rustig uit wat handig is om te onthouden.',
  },
]

/**
 * Vier stappen als tijdlijn (3 dec 2026). Het waren vier losse kaartjes met
 * veel lege ruimte eronder; een lijn door de nummers laat zien dat het één
 * route is, en de route eindigt nu op de knoppen om hem te beginnen.
 * De vierde stap, samen controleren, is wat de doelgroep het meest
 * geruststelt: er wordt niet weggelopen zodra het werkt.
 */
export default function HowItWorksSection({
  title = 'In vier eenvoudige stappen',
}: HowItWorksSectionProps) {
  return (
    <section className="panel-section" aria-labelledby="how-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="panel panel-pad">
          <header className="mb-10 text-center">
            <p className="section-eyebrow">Zo werkt het</p>
            <h2 id="how-heading" className="section-title">{title}</h2>
            <p className="section-subtitle max-w-2xl mx-auto">Geen ingewikkeld proces. We nemen rustig met u door wat er gebeurt.</p>
          </header>

          <ol className="timeline">
            {steps.map((item) => (
              <li key={item.step} className="timeline-step">
                <span className="timeline-dot" aria-hidden="true">{item.step}</span>
                <div className="min-w-0 pt-2 lg:pt-0 lg:pr-4">
                  <h3 className="font-bold text-gray-900 text-xl leading-snug mb-1.5">
                    <span className="sr-only">Stap {item.step}: </span>
                    {item.title}
                  </h3>
                  <p className="body-copy text-gray-600">{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* Stap 1 is "bel of plan online": de knoppen staan dus direct onder
              de route. Bellen voorop, zoals overal op de site. */}
          <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <a href={BUSINESS.PHONE_HREF} className="btn-primary" aria-label={`Bel ${BUSINESS.PHONE}`}>
              <Icon name="phone" className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
              <span className="whitespace-nowrap">Bel <span translate="no">{BUSINESS.PHONE}</span></span>
            </a>
            <Link href="/afspraak-maken" className="btn-secondary">
              Afspraak maken
              <Icon name="arrow-right-short" className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
