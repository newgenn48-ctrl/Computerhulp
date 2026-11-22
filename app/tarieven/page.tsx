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
  { q: 'Wat kost computerhulp aan huis?', a: `Wij rekenen ${PRICING.PER_QUARTER} per kwartier met een minimum van 3 kwartier (${PRICING.MINIMUM_TOTAL} totaal). Voorrijden kost ${PRICING.TRAVEL} in heel ${BUSINESS.REGION}. Alle bedragen zijn inclusief btw; u krijgt geen naheffing.` },
  { q: 'Wat kost een student aan huis?', a: `Hetzelfde tarief: ${PRICING.PER_QUARTER} per kwartier, met een minimum van 3 kwartier (${PRICING.MINIMUM_TOTAL}) en ${PRICING.TRAVEL} voorrijkosten. Er komt niets bovenop omdat er een student langskomt; het is gewoon ons normale tarief.` },
  { q: 'Heb ik een abonnement nodig?', a: 'Nee. Bij ons betaalt u per bezoek. Geen maandelijkse kosten, geen jaarlijks lidmaatschap, geen verplichtingen.' },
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
      <section className="bg-surface pt-6 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="section-eyebrow">Tarieven</p>
          <h1 className="section-title-lg mb-4">
            Wat kost <span className="text-blue-600">computerhulp aan huis</span>?
          </h1>
          <p className="section-subtitle max-w-2xl mx-auto mb-8">
            U betaalt per kwartier en alleen voor de tijd die we nodig hebben, achteraf, via pin, contant of Tikkie.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={BUSINESS.PHONE_HREF} className="btn-primary" aria-label={`Bel ${BUSINESS.PHONE}`}>
              <Icon name="phone" className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
              {BUSINESS.PHONE}
            </a>
            <Link href="/afspraak-maken" className="btn-secondary">
              Afspraak maken
              <Icon name="arrow-right-short" className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing Card */}
      <section className="panel-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 panel panel-pad">
          <div className="card-bezel">
            <div className="card-bezel-inner">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-8 py-8 text-white text-center">
              <div className="text-sm font-semibold uppercase tracking-[0.1em] mb-2 text-blue-100">Ons tarief</div>
              <div className="text-6xl font-extrabold tracking-display-tight tabular-nums mb-1">{PRICING.PER_QUARTER}</div>
              <div className="text-xl text-blue-100">per kwartier</div>
              <div className="text-sm text-blue-100/90 mt-1">{PRICING.VAT_NOTE}</div>
            </div>

            <div className="px-6 sm:px-8 py-8 sm:py-10">
              <div className="text-center mb-8">
                <div className="text-lg text-gray-700 font-medium">Minimaal 3 kwartier + voorrijkosten, all-in vanaf {PRICING.MINIMUM_ALL_IN} {PRICING.VAT_NOTE}</div>
              </div>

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
                <a href={BUSINESS.PHONE_HREF} translate="no" className="btn-primary text-base px-6 whitespace-nowrap" aria-label={`Bel ${BUSINESS.PHONE}`}>
                  <Icon name="phone" className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                  {BUSINESS.PHONE}
                </a>
                <Link href="/afspraak-maken" className="btn-secondary text-base px-6">
                  Afspraak maken
                  <Icon name="arrow-right-short" className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                </Link>
              </div>
            </div>
            </div>
          </div>
        </div>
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
                voorrijkosten bij, één keer per bezoek en voor heel {BUSINESS.REGION}. Een bezoek
                begint dus bij {PRICING.MINIMUM_ALL_IN} all-in: {PRICING.MINIMUM_TOTAL} voor het
                werk en {PRICING.TRAVEL} om bij u te komen. Duurt het langer, dan rekenen we per
                kwartier verder, zodat u nooit voor een heel uur betaalt als er een kwartier
                overblijft.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-8">Wat kost een student aan huis?</h3>
              <p className="body-copy text-gray-700 mb-6">
                Precies hetzelfde. Bij ons komt altijd een HBO-student langs, dus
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 panel panel-pad">
          <div className="text-center mb-10">
            <p className="section-eyebrow">FAQ</p>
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
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            We zijn 7 dagen per week bereikbaar van 08:00 tot 22:00 uur
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={BUSINESS.PHONE_HREF} className="btn-cta-white">
              <Icon name="phone" className="w-6 h-6" strokeWidth={2} aria-hidden="true" />
              {BUSINESS.PHONE}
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
