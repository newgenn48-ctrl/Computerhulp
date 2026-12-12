'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Icon } from '@/components/icons'
import { BUSINESS } from '@/lib/constants'

const NAV_ITEMS: { href: string; label: string; desktopClass?: string }[] = [
  { href: '/diensten', label: 'Diensten' },
  /* De twee landingspagina's waar de advertenties op uitkomen. Op desktop
     laat ik ze weg (daar moeten bellen en afspraak maken voorrang houden),
     in het mobiele menu staan ze wel: daar is ruimte en daar komt het
     grootste deel van de aanvragen vandaan. */
  { href: '/computerhulp-aan-huis', label: 'Computerhulp aan huis', desktopClass: 'hidden' },
  { href: '/student-aan-huis', label: 'Student aan huis', desktopClass: 'hidden' },
  { href: '/tarieven', label: 'Tarieven' },
  { href: '/locaties', label: 'Locaties', desktopClass: 'hidden lg:inline' },
  { href: '/over-ons', label: 'Over ons', desktopClass: 'hidden lg:inline' },
  { href: '/contact', label: 'Contact' },
]

export default function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  /* De logo-fallback zat in de DOM: onError zette style.display = 'none' op de
     <img> en 'block' op de tekst ernaast. Een afgebroken laadpoging (de
     bezoeker klikt door terwijl de header nog laadt, of de verbinding valt even
     weg) vuurt óók onError, en niets zette die inline stijl ooit terug. Het
     logo was dan voor de rest van het bezoek weg. Dat verklaart "de logo soms
     doet het niet". Nu doet React het: faalt het laden, dan rendert de tekst,
     en bij de volgende navigatie krijgt het logo gewoon weer een kans. */
  const [logoFailed, setLogoFailed] = useState(false)

  // Actieve pagina markeren, ook voor subpaden (/diensten/wifi-internet-hulp)
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + '/')

  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 20)
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  // Sluit mobile menu met Escape, voorkomt focus-trap voor toetsenbordgebruikers
  useEffect(() => {
    if (!mobileMenuOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [mobileMenuOpen])

  // Body scroll lock, voorkomt dat achtergrond scrollt terwijl menu open is
  useEffect(() => {
    if (!mobileMenuOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [mobileMenuOpen])

  return (
    <header
      className={`fixed top-0 w-full z-50 transition duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-soft-lg py-2'
          : 'bg-white py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center">
          {/* Logo, fallback-tekst als image faalt */}
          <Link href="/" className="flex items-center group" aria-label={`Naar de homepage van ${BUSINESS.NAME}`}>
            <div className="relative h-10 w-[140px] md:h-11 md:w-[160px] lg:h-12 lg:w-[180px] flex items-center">
              {logoFailed ? (
                <span className="text-blue-700 font-bold text-base sm:text-lg" translate="no">
                  {BUSINESS.NAME}
                </span>
              ) : (
                <Image
                  src="/logo.png"
                  alt={BUSINESS.NAME}
                  fill
                  sizes="180px"
                  /* D-1: object-left, anders staat het merk midden in het vak
                     en begint het ca. 19px rechts van de tekstlijn. */
                  className="object-contain object-left"
                  priority
                  onError={() => setLogoFailed(true)}
                />
              )}
            </div>
          </Link>

          {/* Desktop Navigation, toont vanaf md (768px) zodat ook smallere laptops items zien */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-5" aria-label="Hoofdnavigatie">
            {NAV_ITEMS.map(item => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={`nav-link text-sm lg:text-base ${item.desktopClass ?? ''} ${
                  isActive(item.href) ? 'nav-link-active' : ''
                }`}
              >
                {item.label}
              </Link>
            ))}
            {/* D-3: witte knop met blauwe rand, vóór "Afspraak maken". */}
            <a
              href={BUSINESS.PHONE_HREF}
              translate="no"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl border-2 border-blue-600 bg-white text-blue-700 hover:bg-blue-50 font-semibold text-sm lg:text-base whitespace-nowrap no-underline transition-colors"
              aria-label={`Bel ${BUSINESS.PHONE}`}
            >
              <Icon name="phone" className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              Bel {BUSINESS.PHONE}
            </a>
            <Link href="/afspraak-maken" className="btn-header-cta flex items-center gap-2 text-sm lg:text-base">
              Afspraak maken
              <Icon name="arrow-right-short" className="w-4 h-4" strokeWidth={2} />
            </Link>
          </nav>

          {/* Mobile: Phone + Menu */}
          {/* Vaste pixelmaten (44px aanraakvlak), geen rem: met tekst op 200%
              groeiden padding en iconen mee en werd deze rij 494px breed op
              een scherm van 360 (WCAG 1.4.4/1.4.10, audit 3 dec 2026 I-01). */}
          <div className="flex items-center gap-[8px] md:hidden">
            {/* D-4: het woord "Bel" staat zichtbaar naast het icoon. */}
            <a
              href={BUSINESS.PHONE_HREF}
              className="inline-flex items-center justify-center gap-[6px] min-h-[44px] px-[6px] text-blue-600 hover:text-blue-700 font-semibold text-base no-underline"
              aria-label={`Bel ${BUSINESS.PHONE}`}
            >
              <Icon name="phone" className="w-[24px] h-[24px]" strokeWidth={2} aria-hidden="true" />
              <span>Bel</span>
            </a>
            <button
              type="button"
              className="inline-flex items-center justify-center w-[44px] h-[44px] -mr-[8px] text-gray-700 hover:text-blue-600"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Menu sluiten" : "Menu openen"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobiel-menu"
            >
              <Icon name={mobileMenuOpen ? 'close' : 'menu'} className="w-[24px] h-[24px]" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {/* Het menu scrolt zelf. De pagina erachter staat vast zolang het open
            is (zie de scroll lock hierboven), dus zonder eigen scroll viel op
            een korte telefoon of in liggende stand alles onder de rand buiten
            beeld, en dat waren juist het telefoonnummer en de afspraakknop.
            5.5rem = 12px bovenmarge van de header + 48px balk + 16px mt-4
            + 12px ondermarge. Bellen en afspraak maken staan om dezelfde reden
            bovenaan: die twee moeten altijd in beeld zijn. */}
        {mobileMenuOpen && (
          <div
            id="mobiel-menu"
            className="md:hidden mt-4 pb-4 border-t border-gray-100 relative z-10 bg-white max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain"
          >
            <nav className="flex flex-col gap-1 pt-4 px-1" aria-label="Mobiele navigatie">
              <a href={BUSINESS.PHONE_HREF} onClick={() => setMobileMenuOpen(false)} className="nav-mobile-link font-medium text-blue-700 flex items-center gap-2">
                <Icon name="phone" className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                <span className="whitespace-nowrap">Bel <span translate="no">{BUSINESS.PHONE}</span></span>
              </a>
              <Link href="/afspraak-maken" onClick={() => setMobileMenuOpen(false)} className="btn-header-cta-mobile mb-3">
                Afspraak maken
              </Link>
              {NAV_ITEMS.map(item => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={`nav-mobile-link font-medium ${
                    isActive(item.href) ? 'nav-mobile-link-active' : ''
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>

      {/* Backdrop, sluit menu bij tap buiten */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 top-full bg-black/40 -z-10"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </header>
  )
}
