import Header from './Header'
import Footer from './Footer'
import FloatingButtons from './FloatingButtons'
import StickyMobileBar from './StickyMobileBar'
import Breadcrumb from '@/components/Breadcrumb'
import SkipLink from '@/components/SkipLink'
import CookieConsent from '@/components/CookieConsent'
import ClickIdKeeper from '@/components/ClickIdKeeper'

export default function LayoutShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SkipLink />
      <Header />
      <Breadcrumb />
      {/* Geen eigen onderruimte voor de belbalk: die staat al als padding op
          de body in globals.css. Met beide stond er op de telefoon 80px leeg
          tussen de afsluitband en de footer. */}
      <main id="main-content" className="min-h-screen">
        {children}
      </main>
      <Footer />
      <FloatingButtons />
      <StickyMobileBar />
      <CookieConsent />
      <ClickIdKeeper />
    </>
  )
}
