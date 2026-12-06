'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

const STORAGE_KEY = 'cookie-consent'
export const OPEN_EVENT = 'cookie-consent:open'

function updateConsent(granted: boolean) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  const value = granted ? 'granted' : 'denied'
  window.gtag('consent', 'update', {
    ad_storage: value,
    ad_user_data: value,
    ad_personalization: value,
    analytics_storage: value,
    personalization_storage: value,
  })
  /* ads_data_redaction wordt hier NIET meer gezet. Het head-script in
     app/layout.tsx zet het eenmalig op false en daar blijft het staan, ook bij
     weigeren: de pings zijn dan cookieloos maar houden de gclid, zodat een
     aanvraag of belklik aan de advertentieklik te koppelen blijft. Zet dit niet
     terug op `!granted` -- dat maakte iedereen die de balk negeert onmeetbaar. */
}

export default function CookieConsent() {
  /* Start op `true` zodat de banner in de server-HTML staat en bij de eerste
     paint zichtbaar is. Wie al gekozen heeft ziet hem niet: het inline
     head-script zet data-consent op <html> en CSS verbergt hem dan meteen.
     Het effect hieronder ruimt hem vervolgens netjes uit de DOM op. */
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY)) setVisible(false)
    } catch {
      // localStorage geblokkeerd, banner blijft staan
    }
    /* "Cookie-instellingen" in de footer stuurt dit event. Een gegeven
       toestemming moet even makkelijk in te trekken zijn als te geven. Het
       attribuut gaat eraf, anders verbergt de CSS de banner meteen weer. */
    const reopen = () => {
      document.documentElement.removeAttribute('data-consent')
      setVisible(true)
    }
    window.addEventListener(OPEN_EVENT, reopen)

    /* Op de telefoon lag de melding bij binnenkomst over de knop "Afspraak
       maken" in de hero en over het e-mailveld op /afspraak-maken (gemeten op
       360x640, 6 dec 2026). Daarom toont globals.css hem onder 640px pas na
       de eerste scrollbeweging; dan schuift de inhoud al onder hem door. */
    const root = document.documentElement
    const markScrolled = () => {
      if (window.scrollY > 40) {
        root.setAttribute('data-scrolled', '')
        window.removeEventListener('scroll', markScrolled)
      }
    }
    markScrolled()
    window.addEventListener('scroll', markScrolled, { passive: true })

    return () => {
      window.removeEventListener(OPEN_EVENT, reopen)
      window.removeEventListener('scroll', markScrolled)
    }
  }, [])

  const decide = (granted: boolean) => {
    const choice = granted ? 'accepted' : 'rejected'
    try {
      localStorage.setItem(STORAGE_KEY, choice)
    } catch {
      // negeer storage-fout
    }
    document.documentElement.setAttribute('data-consent', choice)
    updateConsent(granted)
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      role="region"
      aria-live="polite"
      aria-label="Cookie-toestemming"
      /* Op de telefoon staat de melding helemaal onderaan. De ruimte voor de
         bel-balk komt uit globals.css en geldt alleen zolang die balk echt in
         beeld is (html[data-stickybar]). Hiervoor stond hier altijd 76px
         marge, ook bij binnenkomst en op /afspraak-maken waar geen balk is,
         en dan lag de melding over de belknop, de knop "Afspraak maken" of
         het veld Telefoonnummer (gemeten op 360, 375 en 390 breed).
         Vanaf sm is dit een kaartje rechtsonder; de herotekst staat links. */
      className="cookie-consent fixed inset-x-0 bottom-0 z-[60] px-3 pb-2 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:px-0 sm:pb-0 sm:w-[26rem]"
    >
      <div className="bg-white border border-gray-200 rounded-xl shadow-2xl px-3 py-1.5 sm:px-5 sm:py-4">
        {/* Tekst op één regel boven twee even brede knoppen. Naast elkaar
            (tekst links, knoppen rechts) bleef er voor de tekst met het doel
            erbij maar 87px over: vier regels. Gestapeld is de melding even
            hoog en blijven de heroknoppen erboven vrij (gemeten op 360x640). */}
        <div className="flex flex-col items-stretch gap-1.5 sm:gap-2">
          <p className="min-w-0 text-[13px] sm:text-sm text-gray-700 leading-snug">
            {/* Het doel staat erbij: toestemming zonder te weten waarvoor is
                geen geldige toestemming. "Wij gebruiken cookies." zei dat niet. */}
            Cookies voor advertenties van Google.{' '}
            <Link href="/privacy" className="text-blue-700 hover:text-blue-800 underline font-medium">
              Meer uitleg
            </Link>
          </p>
          {/* min-h-[44px]: deze twee knoppen waren 38px hoog en zijn het
              eerste wat iemand op de site moet aanraken.
              Beide knoppen zien er hetzelfde uit. Weigeren was grijs en
              Accepteren een blauwe gradient; dat duwt naar ja, en weigeren
              moet even makkelijk zijn als accepteren (audit 3 dec 2026). */}
          <div className="flex flex-row flex-wrap gap-2">
            {[
              { label: 'Weigeren', granted: false },
              { label: 'Accepteren', granted: true },
            ].map(({ label, granted }) => (
              <button
                key={label}
                type="button"
                onClick={() => decide(granted)}
                className="flex-1 inline-flex items-center justify-center min-h-[44px] px-3 sm:px-4 text-sm font-semibold text-blue-800 bg-white border-2 border-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
