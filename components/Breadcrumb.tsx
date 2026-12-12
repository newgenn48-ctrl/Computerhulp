'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Icon } from '@/components/icons'

interface BreadcrumbItem {
  label: string
  href?: string
}

export default function Breadcrumb() {
  const pathname = usePathname()

  /* Alleen op de tekstpagina's hieronder, een lijst van wat WEL mag in plaats
     van wat niet mag. Niet op de homepage en de conversiepagina's, en niet op
     pagina's met een fotohero: daar stond de breadcrumb onzichtbaar achter de
     vaste header en kostte hij 47px boven de vouw. Die pagina's leveren hun
     spoor zelf in de JSON-LD.

     Een lijst met uitzonderingen ging mis op de 404: de server rendert die
     onder "/_not-found" en toonde "_not found", de browser kreeg de echte URL
     en toonde iets anders. Dat gaf een hydratiefout (React #418). Met deze
     lijst krijgt een onbekende URL op beide plekken geen breadcrumb. */
  const toegestaan = ['/contact', '/faq', '/privacy', '/tarieven', '/voorwaarden', '/waarom-ons', '/kennisbank']
  if (!toegestaan.some(pad => pathname === pad || pathname.startsWith(`${pad}/`))) {
    return null
  }

  const lichteBalk = pathname === '/tarieven' || pathname === '/contact'

  const pathSegments = pathname.split('/').filter(segment => segment)

  const breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Home', href: '/' }
  ]

  /* Labels waar de slug zelf niet goed leest. De rest krijgt zinskapitaal:
     in het Nederlands krijgt alleen het eerste woord een hoofdletter, dus
     "Website laten maken" en niet "Website Laten Maken". Dat geldt ook voor
     de kennisbankslugs, want dat zijn hele zinnen. */
  const LABELS: Record<string, string> = {
    faq: 'Veelgestelde vragen',
    'waarom-ons': 'Waarom ons',
  }

  const zinskapitaal = (slug: string) => {
    const woorden = slug.split('-').join(' ')
    return woorden.charAt(0).toUpperCase() + woorden.slice(1)
  }

  // Build breadcrumb trail
  let currentPath = ''
  pathSegments.forEach((segment, index) => {
    currentPath += `/${segment}`

    const label = LABELS[segment] ?? zinskapitaal(segment)

    // Add to breadcrumb trail (only if not already added)
    const isLastSegment = index === pathSegments.length - 1
    const alreadyAdded = breadcrumbItems.some(item => item.label === label)

    if (!alreadyAdded) {
      breadcrumbItems.push({
        label,
        href: isLastSegment ? undefined : currentPath
      })
    } else if (isLastSegment) {
      // If last segment and already added as parent, remove href from last item
      breadcrumbItems[breadcrumbItems.length - 1].href = undefined
    }
  })

  // Geen eigen BreadcrumbList-schema meer: de pagina's leveren die zelf in hun
  // JSON-LD-graph, en twee lijsten met verschillende labels op één pagina botsen.

  return (
    <>
      {/* pt-[4.75rem] houdt de vaste header (74px) vrij. Zonder die ruimte
          viel de hele balk achter de header en was hij op geen enkele pagina
          te zien. De pagina's die hierop volgen hebben hun eigen bovenmarge
          daarom kleiner gekregen. */}
      {/* D-5: op /tarieven en /contact geen grijze band, alleen een haarlijn. */}
      <nav
        aria-label="Breadcrumb"
        className={`${lichteBalk ? '' : 'bg-surface '}border-b border-gray-200 pt-[4.75rem]`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1">
          <ol className="flex items-center gap-2 text-sm text-gray-600 flex-wrap">
            {breadcrumbItems.map((item, index) => (
              <li key={index} className="flex items-center gap-2">
                {index > 0 && (
                  <Icon name="chevron-right" className="w-4 h-4 text-gray-400" strokeWidth={2} />
                )}
                {item.href ? (
                  <Link
                    href={item.href}
                    className="inline-flex items-center min-h-[44px] px-1 -mx-1 hover:text-blue-600 transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-gray-900">{item.label}</span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </nav>
    </>
  )
}
