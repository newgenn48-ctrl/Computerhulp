'use client'

import { OPEN_EVENT } from '@/components/CookieConsent'

/**
 * Opent de cookiemelding opnieuw, zodat een eerder gegeven toestemming even
 * makkelijk in te trekken is als hij gegeven werd. Een knop en geen link:
 * er wordt niet genavigeerd.
 */
export default function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
    >
      Cookie-instellingen
    </button>
  )
}
