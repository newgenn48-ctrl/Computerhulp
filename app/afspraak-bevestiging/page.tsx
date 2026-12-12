import Link from 'next/link'
import { Metadata } from 'next'
import ConversionTracker from '@/components/ConversionTracker'
import { Icon } from '@/components/icons'
import { BUSINESS, PRICING, HOURS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Afspraak ontvangen | Computerhulp aan huis',
  description: 'Bedankt voor uw afspraakaanvraag. We bellen u terug. Hulp komt vaak op dezelfde dag of de volgende dag, met flexibele afspraken.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function AfspraakBevestigingPage() {
  return (
    <>
      <ConversionTracker
        conversionId="AW-16733341823"
        conversionLabel="aDxYCK7Ct-gaEP-Qiqs-"
      />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-12 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-6">
              <Icon name="check" className="w-12 h-12 text-blue-600" strokeWidth={2} />
            </div>
            {/* cta-title en niet section-title: die laatste zet donkere letters
                en een blauwe streep op dit blauwe vlak. */}
            <h1 className="cta-title mb-4">Aanvraag ontvangen</h1>
            <p className="text-xl text-blue-50">Bedankt voor uw vertrouwen in {BUSINESS.NAME}</p>
          </div>

          <div className="px-8 py-10">
            <div className="space-y-6">
              <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg">
                <h2 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">
                  <Icon name="clock" className="w-6 h-6" strokeWidth={2} />
                  Wat gebeurt er nu?
                </h2>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">1</span>
                    <div>
                      <p className="font-semibold text-gray-900">Vaak vandaag of morgen geholpen</p>
                      <p className="text-gray-700">We bellen u om een concrete afspraak in te plannen</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">2</span>
                    <div>
                      <p className="font-semibold text-gray-900">Met flexibele afspraken</p>
                      <p className="text-gray-700">Onze HBO ICT-student komt bij u thuis en helpt u rustig verder</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">3</span>
                    <div>
                      <p className="font-semibold text-gray-900">Probleem opgelost</p>
                      <p className="text-gray-700">U kunt weer verder met uw computer, laptop of andere apparaten</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg">
                <div className="flex items-start gap-3">
                  <Icon name="email" className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" strokeWidth={2} />
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Check uw e-mail</p>
                    <p className="text-gray-700">U ontvangt een bevestiging per e-mail met de details van uw aanvraag.</p>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-lg">
                <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Icon name="phone" className="w-5 h-5 text-yellow-600" strokeWidth={2} />
                  Heeft u spoed?
                </h3>
                <p className="text-gray-700 mb-4">
                  Wacht niet en bel ons direct. We zijn {HOURS.DAYS} bereikbaar van {HOURS.OPEN} tot {HOURS.CLOSE} uur.
                </p>
                <a href={BUSINESS.PHONE_HREF} className="btn-primary">
                  <Icon name="phone" className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                  <span>Bel <span translate="no" className="whitespace-nowrap">{BUSINESS.PHONE}</span></span>
                </a>
              </div>

              <div className="border-t pt-6">
                <h3 className="font-bold text-gray-900 mb-4">Wat u kunt verwachten</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[`${PRICING.TRAVEL} voorrijkosten`, `Transparant tarief ${PRICING.PER_QUARTER}/kwartier`, 'HBO ICT-student, uitleg in gewone taal', 'De meeste problemen worden binnen de minimale afname opgelost'].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <Icon name="check" className="w-6 h-6 text-blue-600 flex-shrink-0" strokeWidth={2} aria-hidden="true" />
                      <p className="text-gray-700">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* De aanvraag is binnen, dus hier hoort geen hoofdknop meer. De
                  enige opvallende knop op deze pagina is die voor spoed. */}
              <div className="border-t pt-6 flex flex-col sm:flex-row sm:items-center gap-4">
                <Link href="/diensten" className="btn-secondary justify-center">
                  Bekijk onze diensten
                </Link>
                <Link
                  href="/"
                  className="inline-flex items-center justify-center min-h-11 px-2 text-lg font-semibold text-blue-700 underline underline-offset-4 hover:text-blue-900"
                >
                  Terug naar home
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600 mb-4">{HOURS.DAYS} bereikbaar, van {HOURS.OPEN} tot {HOURS.CLOSE} uur</p>
          <div className="flex justify-center items-center gap-6 flex-wrap">
            <div className="flex items-center gap-2 text-gray-700">
              <Icon name="shield" className="w-5 h-5 text-blue-600" strokeWidth={2} aria-hidden="true" />
              <span className="font-semibold">KvK {BUSINESS.KVK}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}
