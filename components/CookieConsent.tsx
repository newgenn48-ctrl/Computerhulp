'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

const STORAGE_KEY = 'cookie-consent'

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
      /* mb-[76px] op mobiel houdt de sticky bel-balk volledig vrij. Vanaf sm
         is dit een kaartje rechtsonder in plaats van een balk over de volle
         breedte: die balk dekte de onderste 88px van het scherm, en precies
         daar staat op de hero de belknop. Rechtsonder, want de herotekst
         staat links. */
      className="cookie-consent fixed inset-x-0 bottom-0 z-[60] px-3 pb-3 mb-[76px] sm:mb-0 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:px-0 sm:pb-0 sm:w-[26rem]"
    >
      <div className="bg-white border border-gray-200 rounded-xl shadow-2xl px-3 py-2 sm:px-5 sm:py-4">
        {/* Zo laag als het kan op de telefoon: elke pixel hier komt van de
            herobuttons af, die er direct achter liggen. */}
        <div className="flex flex-col gap-2">
          {/* Eén regel op de telefoon: elke extra tekstregel hier duwt de
              balk 16px omhoog, over de belknop in de hero heen. */}
          <p className="flex-1 text-xs sm:text-sm text-gray-700 leading-snug">
            Cookies voor de site en advertenties.{' '}
            <Link href="/privacy" className="text-blue-600 hover:text-blue-700 underline font-medium">
              Lees meer
            </Link>
          </p>
          {/* min-h-[44px]: deze twee knoppen waren 38px hoog en zijn het
              eerste wat iemand op de site moet aanraken. */}
          <div className="flex flex-row gap-2 flex-shrink-0">
            <button
              type="button"
              onClick={() => decide(false)}
              className="flex-1 inline-flex items-center justify-center min-h-[44px] px-4 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Weigeren
            </button>
            <button
              type="button"
              onClick={() => decide(true)}
              className="flex-1 inline-flex items-center justify-center min-h-[44px] px-4 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 rounded-lg transition-colors shadow-sm"
            >
              Accepteren
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
