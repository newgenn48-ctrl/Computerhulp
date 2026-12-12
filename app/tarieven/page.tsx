import { Metadata } from 'next'
import Link from 'next/link'
import { Icon } from '@/components/icons'
import { BUSINESS, PRICING, OG_IMAGE, NO_FIX_QUESTION, NO_FIX_PROMISE } from '@/lib/constants'

export const metadata: Metadata = {
  title: `Tarieven computerhulp aan huis | ${PRICING.PER_QUARTER} per kwartier`,
  description: `Wat kost computerhulp aan huis? ${PRICING.PER_QUARTER} per kwartier, ${PRICING.TRAVEL} voorrijkosten, geen abonnement. Ook de tarieven voor een student aan huis.`,
  openGraph: {
    images: OG_IMAGE,
    title: 'Tarieven computerhulp aan huis | Geen abonnement',
    description: `Transparante tarieven. ${PRICING.PER_QUARTER} per kwartier, ${PRICING.TRAVEL} voorrijkosten. Eerlijke prijzen, geen verrassingen.`,
    type: 'website',
    url: 'https://computerhulpzh.nl/tarieven',
  },
  alternates: {
    canonical: 'https://computerhulpzh.nl/tarieven',
  },
}

const faqs = [
  { q: 'Wat kost computerhulp aan huis?', a: `Wij rekenen ${PRICING.PER_QUARTER} per kwartier met een minimum van 3 kwartier. Voorrijden kost ${PRICING.TRAVEL} in heel ${BUSINESS.REGION}. Alle bedragen zijn inclusief btw; u krijgt geen naheffing.` },
  { q: 'Wat kost een student aan huis?', a: `Hetzelfde tarief: ${PRICING.PER_QUARTER} per kwartier, met een minimum van 3 kwartier en ${PRICING.TRAVEL} voorrijkosten. Er komt niets bovenop omdat er een student langskomt; het is gewoon ons normale tarief.` },
  { q: 'Heb ik een abonnement nodig?', a: 'Nee. Bij ons betaalt u per bezoek. Geen maandelijkse kosten, geen jaarlijks lidmaatschap.' },
  { q: 'Zit ik bij jullie vast aan een abonnement dat ik moet opzeggen?', a: 'Nee. Er is bij ons niets om op te zeggen, omdat er niets doorloopt. U belt wanneer u ons nodig heeft en betaalt alleen dat bezoek. Blijft het een jaar stil, dan kost het u ook niets.' },
  { q: 'Wat kost voorrijden?', a: `Voorrijden kost ${PRICING.TRAVEL}, in heel ${BUSINESS.REGION}, hoe ver we ook moeten rijden. Dat bedrag staat vast en komt één keer per bezoek op de rekening.` },
  { q: 'Wat kost computerhulp voor senioren?', a: `Ook ${PRICING.PER_QUARTER} per kwartier. Wij rekenen geen apart seniorentarief, maar nemen wel de tijd om het rustig uit te leggen en het u zelf te laten proberen.` },
  { q: 'Zijn er extra kosten in de avond of het weekend?', a: `Nee, wij rekenen hetzelfde tarief op alle dagen en tijden. Of u nu op maandag om 10:00 of op zaterdag om 20:00 belt, u betaalt gewoon ${PRICING.PER_QUARTER} per kwartier.` },
  { q: 'Hoe kan ik betalen?', a: 'U kunt na afloop betalen via pin, contant of Tikkie. We rekenen af zodra het werk klaar is. Facturen zijn ook mogelijk voor bedrijven.' },
  { q: 'Krijg ik vooraf een inschatting?', a: 'Ja, we geven altijd een eerlijke inschatting van hoeveel tijd we denken nodig te hebben. Zo weet u vooraf waar u aan toe bent.' },
  { q: NO_FIX_QUESTION, a: NO_FIX_PROMISE },
]

/* Schema en zichtbare FAQ komen uit dezelfde lijst - Google eist dat ze
   overeenkomen, en zo kan het niet meer uit de pas lopen. */
const faqData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function TarievenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />

      {/* Hero */}
      <section className="bg-surface pt-6 pb-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="section-eyebrow">Tarieven</p>
          {/* D-9: zelfde kop als de andere pagina's, met de blauwe markering. */}
          <h1 className="hero-title text-ink-900 mb-4">
            Wat kost <span className="hero-highlight text-ink-900">computerhulp aan huis</span>?
          </h1>
          <p className="section-subtitle max-w-2xl mx-auto">
            U betaalt per kwartier en alleen voor de tijd die we nodig hebben, achteraf, via pin, contant of Tikkie.
          </p>
          {/* Besluit 13 dec: deze zin staat in het eerste scherm, zodat de kale
              €14,50 in de kaart niet de eerste prijs is. Hij stond eerst in de kaart. */}
          <p className="text-lg text-gray-700 font-medium max-w-2xl mx-auto mt-4">€56 voor het eerste bezoek van 3 kwartier, inclusief €12,50 voorrijkosten en btw. Daarna €14,50 per kwartier.</p>
          {/* Hier stonden een belknop en een afspraakknop, vóór het bedrag en
              nog een keer direct eronder in de tariefkaart. Wie op deze pagina
              komt wil eerst het bedrag zien; de knoppen staan in de kaart. */}
        </div>
      </section>

      {/* Pricing Card */}
      <section className="panel-section">
        <div className="mx-4 sm:mx-auto max-w-4xl px-4 sm:px-6 panel panel-pad">
          <div className="card-bezel">
            <div className="card-bezel-inner">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-8 py-8 text-white text-center">
              <div className="text-sm font-semibold uppercase tracking-[0.1em] mb-2 text-blue-50">Ons tarief</div>
              {/* text-5xl op de telefoon: met 6xl was "€14,50" op 320px 251px
                  breed in een vak van 210px en stak het in de binnenrand. */}
              <div className="text-5xl sm:text-6xl font-extrabold tracking-display-tight tabular-nums mb-1">{PRICING.PER_QUARTER}</div>
              <div className="text-xl text-blue-50">per kwartier</div>
              <div className="text-sm text-blue-50 mt-1">{PRICING.VAT_NOTE}</div>
            </div>

            <div className="px-6 sm:px-8 py-8 sm:py-10">
              <div className="space-y-4 mb-8">
                {[
                  `Slechts ${PRICING.TRAVEL} voorrijkosten in heel ${BUSINESS.REGION}`,
                  'Geen extra kosten in de avond of het weekend',
                  'Betalen pas achteraf via pin, contant of Tikkie',
                  'Eerlijke inschatting vooraf',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <Icon name="check" className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" strokeWidth={2} />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <a href={BUSINESS.PHONE_HREF} className="btn-primary text-base px-4 sm:px-6" aria-label={`Bel ${BUSINESS.PHONE}`}>
                  <Icon name="phone" className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                  <span className="whitespace-nowrap">Bel <span translate="no">{BUSINESS.PHONE}</span></span>
                </a>
                <Link href="/afspraak-maken" className="btn-secondary text-base px-6">
                  Afspraak maken
                  <Icon name="arrow-right-short" className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                </Link>
              </div>

              <p className="mt-6 text-sm text-gray-600 text-center">KvK: {BUSINESS.KVK}</p>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* Belknop direct na het prijsblok (besluit 13 dec). Min. 44 px: btn-primary is ruim hoger. */}
      <section className="px-4 pb-10 flex justify-center">
        <a href={BUSINESS.PHONE_HREF} className="btn-primary text-base px-4 sm:px-6" aria-label={`Bel ${BUSINESS.PHONE}`}>
          <Icon name="phone" className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          <span className="whitespace-nowrap">Bel <span translate="no">{BUSINESS.PHONE}</span></span>
        </a>
      </section>

      {/* Uitleg bij de tarieven. Search Console laat 2.441 vertoningen zien op
          prijsvragen ('wat kost computerhulp aan huis', 'student aan huis
          kosten') die tot nu toe op stadspagina's landden: die vragen horen
          hier letterlijk beantwoord te staan. */}
      <section className="py-12 lg:py-16 bg-surface" aria-labelledby="tarieven-uitleg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <article>
            <h2 id="tarieven-uitleg" className="section-title mb-6">
              Tarieven computerhulp aan huis
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="body-copy text-gray-700 mb-6">
                Wij rekenen {PRICING.PER_QUARTER} per kwartier, {PRICING.VAT_NOTE}, met een
                minimum van {PRICING.MINIMUM_QUARTERS} kwartier. Daar komt {PRICING.TRAVEL} aan
                voorrijkosten bij, één keer per bezoek en voor heel {BUSINESS.REGION}. Duurt het langer, dan rekenen we per
                kwartier verder, zodat u nooit voor een heel uur betaalt als er een kwartier
                overblijft.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-8">Wat kost een student aan huis?</h3>
              <p className="body-copy text-gray-700 mb-6">
                Precies hetzelfde. Bij ons komt een HBO ICT-student langs, dus
                {' '}{PRICING.PER_QUARTER} per kwartier is gewoon ons tarief; er is geen apart
                studententarief en er komt niets bovenop. U zit ook nergens aan vast: geen
                abonnement, geen lidmaatschap, geen opzegtermijn. U belt wanneer u ons nodig heeft
                en betaalt alleen dat ene bezoek. Blijft het daarna een jaar stil, dan kost het u
                niets.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-8">Wat u vooraf weet</h3>
              <ul className="space-y-3 text-gray-700 mb-6">
                <li className="check-list-item">
                  <Icon name="check" className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" strokeWidth={2} />
                  <span><strong>Een inschatting voordat we beginnen:</strong> we zeggen hoeveel kwartier we denken nodig te hebben, zodat u weet waar u aan toe bent.</span>
                </li>
                <li className="check-list-item">
                  <Icon name="check" className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" strokeWidth={2} />
                  <span><strong>Hetzelfde tarief in de avond en het weekend:</strong> geen toeslag op zaterdag, zondag of &apos;s avonds.</span>
                </li>
                <li className="check-list-item">
                  <Icon name="check" className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" strokeWidth={2} />
                  <span><strong>Betalen achteraf:</strong> pas als het werk klaar is, via pin, contant of Tikkie.</span>
                </li>
                <li className="check-list-item">
                  <Icon name="check" className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" strokeWidth={2} />
                  <span><strong>{NO_FIX_QUESTION}</strong> {NO_FIX_PROMISE}</span>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      {/* FAQ */}
      <section className="panel-section">
        <div className="mx-4 sm:mx-auto max-w-4xl px-4 sm:px-6 panel panel-pad">
          <div className="text-center mb-10">
            <h2 className="section-title">Veelgestelde vragen over onze tarieven</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <details key={idx} className="group faq-item">
                <summary className="faq-summary">
                  {faq.q}
                  <Icon name="chevron-down" className="w-5 h-5 text-gray-500 transition-transform group-open:rotate-180 flex-shrink-0" strokeWidth={2} />
                </summary>
                <div className="faq-answer">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="cta-section-blue" aria-label="Contact opnemen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="cta-title mb-6">
            Hulp nodig? Bel ons gerust
          </h2>
          <p className="text-xl text-blue-50 mb-10 max-w-2xl mx-auto">
            We zijn 7 dagen per week bereikbaar van 08:00 tot 22:00 uur
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={BUSINESS.PHONE_HREF} className="btn-cta-white" aria-label={`Bel ${BUSINESS.PHONE}`}>
              <Icon name="phone" className="w-6 h-6" strokeWidth={2} aria-hidden="true" />
              <span className="whitespace-nowrap">Bel <span translate="no">{BUSINESS.PHONE}</span></span>
            </a>
            <Link href="/afspraak-maken" className="btn-cta-dark">
              Afspraak maken
              <Icon name="arrow-right-short" className="w-6 h-6" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
