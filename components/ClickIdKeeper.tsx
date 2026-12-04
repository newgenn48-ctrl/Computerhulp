'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/* Klik-id's die Google Ads aan de landings-URL hangt. */
const CLICK_ID_PARAMS = ['gclid', 'gbraid', 'wbraid'] as const

/* Alleen in het geheugen van deze paginasessie: geen cookie, geen opslag. */
const kept: Record<string, string> = {}

/**
 * Houdt het klik-id van de advertentie in de adresbalk bij interne paginawissels.
 *
 * Een bezoeker zonder cookietoestemming heeft geen _gcl-cookie; gtag leest het
 * klik-id dan uit de URL van de pagina waarop de conversie afgaat. Next <Link>
 * navigeert zonder de querystring mee te nemen, dus op /afspraak-maken was het
 * klik-id weg en kon de formulierconversie niet aan de advertentieklik worden
 * gekoppeld (gemeten op 2 dec 2026: page_view op de landingspagina mét gclid,
 * op /afspraak-maken zonder).
 */
export default function ClickIdKeeper() {
  const pathname = usePathname()

  useEffect(() => {
    const url = new URL(window.location.href)
    let changed = false
    for (const key of CLICK_ID_PARAMS) {
      const current = url.searchParams.get(key)
      if (current) {
        kept[key] = current
      } else if (kept[key]) {
        url.searchParams.set(key, kept[key])
        changed = true
      }
    }
    if (changed) {
      window.history.replaceState(null, '', url.pathname + url.search + url.hash)
    }
  }, [pathname])

  return null
}
