import { Metadata } from 'next'
import { BUSINESS, HOURS, OG_IMAGE } from '@/lib/constants'

export const metadata: Metadata = {
  title: `Contact | Computerhulp aan huis | Bel ${BUSINESS.PHONE}`,
  description: `Neem contact op met ${BUSINESS.NAME}. Bel ${BUSINESS.PHONE} of vul het formulier in. Meestal binnen enkele uren reactie. ${HOURS.DAYS} bereikbaar.`,
  openGraph: {
    images: OG_IMAGE,
    title: 'Contact | Computerhulp aan huis',
    description: `Neem contact op voor computerhulp aan huis. Bel ${BUSINESS.PHONE} of vul het formulier in. Meestal binnen enkele uren reactie.`,
    type: 'website',
    url: `${BUSINESS.URL}/contact`,
  },
  alternates: {
    canonical: `${BUSINESS.URL}/contact`,
  },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
