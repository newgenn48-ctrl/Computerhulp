import { Metadata } from 'next'
import Link from 'next/link'
import { Icon } from '@/components/icons'
import { BUSINESS, PRICING, OG_IMAGE, NO_FIX_PROMISE, NO_FIX_QUESTION } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Veelgestelde vragen (FAQ) | Computerhulp aan huis',
  description: `Antwoorden op veelgestelde vragen over computerhulp aan huis: prijzen, werkgebied, diensten en meer. Vaak op dezelfde dag of de volgende dag, met flexibele afspraken. Bel ons op ${BUSINESS.PHONE}.`,
  openGraph: {
    images: OG_IMAGE,
    title: 'Veelgestelde vragen (FAQ) | Computerhulp aan huis',
    description: 'Antwoorden op veelgestelde vragen over onze computerhulp diensten, prijzen en werkgebied.',
    type: 'website',
    url: `${BUSINESS.URL}/faq`,
  },
  alternates: {
    canonical: `${BUSINESS.URL}/faq`,
  },
}


export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />

      <div className="pb-20">
        {/* Hero */}
        <section className="bg-surface pt-6 pb-12 sm:pb-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <span className="eyebrow">Hulp & informatie</span>
            <h1 className="section-title-lg mb-4">
              Veelgestelde <span className="text-blue-600">vragen</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
              Snel antwoord op vragen over prijzen, werkwijze en werkgebied. Staat uw vraag er niet bij? Bel ons gerust.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
        </section>

        {/* FAQ Content */}
        <section className="panel-section">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 panel panel-pad">
            {faqCategories.map((category, idx) => (
              <div key={idx} className="mb-16 last:mb-0">
                <h2 className="section-title flex items-center gap-3">
                  {category.title}
                </h2>

                <div className="space-y-4">
                  {category.questions.map((item, qIdx) => (
                    <details key={qIdx} className="group faq-item">
                      <summary className="faq-summary">
                        {item.question}
                        <Icon name="chevron-down" className="w-5 h-5 text-gray-500 transition-transform group-open:rotate-180 flex-shrink-0" strokeWidth={2} />
                      </summary>
                      <div className="faq-answer">
                        {item.answer}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section-blue" aria-label="Contact opnemen">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="cta-title mb-4">Staat uw vraag er niet bij?</h2>
            <p className="text-xl text-blue-50 mb-8">
              Bel ons direct of stuur een bericht, we helpen u graag verder.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={BUSINESS.PHONE_HREF} className="btn-cta-white" aria-label={`Bel ${BUSINESS.PHONE}`}>
                <Icon name="phone" className="w-6 h-6" strokeWidth={2} aria-hidden="true" />
                <span className="whitespace-nowrap">Bel <span translate="no">{BUSINESS.PHONE}</span></span>
              </a>
              <Link href="/afspraak-maken" className="btn-cta-dark">
                Afspraak maken
                <Icon name="arrow-right-short" className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

const faqCategories = [
  {
    title: 'Prijzen en betaling',
    questions: [
      {
        question: 'Wat zijn de kosten voor computerhulp?',
        answer: `We rekenen ${PRICING.PER_QUARTER} per kwartier met een minimum van 3 kwartier, plus ${PRICING.TRAVEL} voorrijkosten. Een bezoek kost dus vanaf ${PRICING.MINIMUM_ALL_IN} all-in; daar komt niets meer bij.`
      },
      {
        question: 'Zijn er voorrijkosten?',
        answer: `Ja, in heel Zuid-Holland zijn de voorrijkosten slechts ${PRICING.TRAVEL}. Of u nu in Den Haag, Rotterdam, Leiden of een klein dorpje woont.`
      },
      {
        question: 'Hoe kan ik betalen?',
        answer: 'U kunt na afloop betalen via pin, contant of Tikkie. We rekenen af zodra het werk klaar is, zodat u precies weet waar u voor betaalt. Facturen zijn ook mogelijk voor bedrijven.'
      },
      {
        question: 'Krijg ik een inschatting vooraf?',
        answer: 'Ja, we geven altijd een eerlijke inschatting van hoeveel tijd we denken nodig te hebben. Soms valt het mee, soms tegen. We communiceren altijd open en eerlijk.'
      },
      {
        question: 'Zijn er extra kosten in de avond of weekend?',
        answer: `Nee, we rekenen hetzelfde tarief op alle dagen en tijden. Ook op zaterdag, zondag of in de avonduren betaalt u gewoon ${PRICING.PER_QUARTER} per kwartier.`
      }
    ]
  },
  {
    title: 'Planning en beschikbaarheid',
    questions: [
      {
        question: 'Hoe snel kunnen jullie langskomen?',
        answer: 'Hulp komt vaak op dezelfde dag of de volgende dag, met flexibele afspraken. Bij spoedsituaties proberen we vaak nog dezelfde dag te komen. Bel ons en we kijken wat mogelijk is.'
      },
      {
        question: 'Werken jullie ook in het weekend?',
        answer: 'Ja, we werken 7 dagen per week. Ook op zaterdag en zondag komen we graag bij u langs. Dit is handig als u doordeweeks werkt.'
      },
      {
        question: 'Kunnen jullie \'s avonds komen?',
        answer: 'Ja, we zijn ook in de avonduren beschikbaar tot 22:00 uur. Ideaal als u overdag werkt of de kinderen naar bed zijn.'
      },
      {
        question: 'Hoe maak ik een afspraak?',
        answer: `Bel ons op ${BUSINESS.PHONE} of vul het contactformulier in. We bellen u terug en plannen samen een moment dat u uitkomt. Hulp komt vaak op dezelfde dag of de volgende dag, met flexibele afspraken.`
      }
    ]
  },
  {
    title: 'Diensten en problemen',
    questions: [
      {
        question: 'Welke problemen kunnen jullie oplossen?',
        answer: 'Eigenlijk alle IT-problemen: computers, laptops, printers, wifi, e-mail, tablets, smartphones, software installeren, pop-ups en ongewenste programma’s weghalen, bestanden terughalen en persoonlijke training. Als het met technologie te maken heeft, helpen we.'
      },
      {
        question: 'Helpen jullie met alle merken computers?',
        answer: 'Ja, we werken met alle besturingssystemen en alle merken computers, laptops, tablets en smartphones.'
      },
      {
        question: 'Kunnen jullie mijn data redden?',
        answer: 'In veel gevallen wel. Als uw computer crasht of niet meer start, kunnen we vaak nog bestanden redden. We kunnen echter geen garantie geven: dat hangt af van de schade.'
      },
      {
        question: 'Installeren jullie ook nieuwe apparaten?',
        answer: 'Ja, we helpen graag met het installeren van nieuwe computers, laptops, printers, routers en andere apparatuur. We zorgen dat alles werkt en leggen uit hoe u het gebruikt.'
      },
      {
        question: 'Geven jullie ook uitleg en training?',
        answer: 'Absoluut! We nemen altijd de tijd om uit te leggen wat we doen. Ook geven we persoonlijke trainingen voor computergebruik, internet, e-mail en specifieke programma\'s.'
      }
    ]
  },
  {
    title: 'Werkgebied',
    questions: [
      {
        question: 'Waar komen jullie langs?',
        answer: 'We werken in heel Zuid-Holland, inclusief Den Haag, Rotterdam, Leiden, Delft, Zoetermeer, Gouda, Dordrecht, Alphen aan den Rijn, en alle kleinere plaatsen daartussen.'
      },
      {
        question: 'Komen jullie ook buiten Zuid-Holland?',
        answer: 'In principe werken we alleen in Zuid-Holland. Voor aangrenzende gebieden kunt u altijd bellen, soms kunnen we een uitzondering maken.'
      }
    ]
  },
  {
    title: 'Privacy en veiligheid',
    questions: [
      {
        question: 'Zijn mijn gegevens veilig bij jullie?',
        answer: 'Ja, we behandelen uw gegevens met de grootst mogelijke zorgvuldigheid. We kijken alleen naar wat nodig is voor de hulp. Zie onze privacyverklaring voor wat we delen.'
      },
      {
        question: 'Wie komt er bij mij thuis?',
        answer: `Een HBO ICT-student uit uw eigen regio. Wilt u vooraf weten wie er komt? Bel ${BUSINESS.PHONE}, dan zeggen we wie er ingepland staat. Wij zijn ingeschreven bij de KvK onder ${BUSINESS.KVK}.`
      },
      {
        /* Stond hier als 'Wat als ik niet tevreden ben?', maar het antwoord
           eronder gaat over een probleem dat niet op te lossen is. Dat is iets
           anders dan ontevredenheid, en op /tarieven en de dienstenpagina's
           hoort dit antwoord al bij NO_FIX_QUESTION. Nu overal dezelfde vraag
           bij hetzelfde antwoord. */
        question: NO_FIX_QUESTION,
        answer: NO_FIX_PROMISE
      }
    ]
  },
  {
    title: 'Overige vragen',
    questions: [
      {
        question: 'Moet ik thuis blijven tijdens het bezoek?',
        answer: 'Ja, u blijft er gewoon bij. We werken aan uw eigen tafel en uw apparaat gaat niet mee. Zo ziet u wat we doen en kunt u meteen vragen stellen.'
      },
      {
        question: 'Wat moet ik klaar hebben?',
        answer: 'Alleen het apparaat waar u hulp mee nodig heeft. Inloggegevens zijn handig om bij de hand te hebben. Verder zorgen wij voor alle benodigde tools.'
      },
      {
        question: 'Helpen jullie ook bedrijven?',
        answer: 'Ja, we helpen ook kleine bedrijven en ZZP\'ers met hun IT-problemen. Voor grotere bedrijven kunnen we een offerte op maat maken.'
      }
    ]
  }
]

/* Schema en zichtbare vragen komen uit dezelfde lijst, zodat ze nooit uit de pas lopen. */
const faqStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqCategories.flatMap((c) =>
    c.questions.map((q) => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: { '@type': 'Answer', text: q.answer },
    }))
  ),
}
