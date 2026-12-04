import { MetadataRoute } from 'next'
import { citySlugs, services } from '@/lib/cities'
import { regionSlugs } from '@/lib/regions'
import { articles } from '@/lib/kennisbank'

/* Wijzigingsdatum per paginasoort.
   --------------------------------
   Echte datums in plaats van de buildtijd: Google negeert een lastmod die
   bij elke build voor alle URL's tegelijk verspringt, en vertrouwt de
   sitemap dan minder. Het omgekeerde is even schadelijk: hier stonden twee
   datums in oktober voor alles, terwijl de dienstpagina's, /tarieven en de
   stadspagina's daarna inhoudelijk zijn herschreven.

   Werk een datum alleen bij als de inhoud van die soort pagina echt is
   gewijzigd (tekst, prijzen, koppen, structured data), niet bij een
   stijlwijziging die de hele site raakt. Kennisbankartikelen staan hier
   niet tussen: die dragen hun eigen dateModified in lib/kennisbank.ts. */
const LAST_MODIFIED = {
  home: '2026-12-02',
  /** /computerhulp-aan-huis en /student-aan-huis */
  hubs: '2026-12-02',
  /** /diensten en de tien pagina's eronder */
  services: '2026-12-02',
  tarieven: '2026-12-02',
  /** /regio/[slug] */
  regions: '2026-12-02',
  /** alle stadspagina's, beide varianten */
  cities: '2026-12-02',
  locaties: '2026-10-14',
  /** contact, afspraak maken, over ons, waarom ons, faq */
  info: '2026-10-14',
  /** privacy en voorwaarden */
  legal: '2026-10-14',
} as const

const datum = (soort: keyof typeof LAST_MODIFIED) => new Date(LAST_MODIFIED[soort])

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://computerhulpzh.nl'

  /* priority en changeFrequency staan er niet meer in: Google leest ze
     niet, en een lijst waarin bijna alles 0.8 of hoger is zegt ook niets. */
  const basePages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: datum('home') },
    { url: `${baseUrl}/computerhulp-aan-huis`, lastModified: datum('hubs') },
    { url: `${baseUrl}/student-aan-huis`, lastModified: datum('hubs') },
    { url: `${baseUrl}/diensten`, lastModified: datum('services') },
    { url: `${baseUrl}/afspraak-maken`, lastModified: datum('info') },
    { url: `${baseUrl}/tarieven`, lastModified: datum('tarieven') },
    { url: `${baseUrl}/contact`, lastModified: datum('info') },
    { url: `${baseUrl}/over-ons`, lastModified: datum('info') },
    { url: `${baseUrl}/waarom-ons`, lastModified: datum('info') },
    { url: `${baseUrl}/faq`, lastModified: datum('info') },
    { url: `${baseUrl}/privacy`, lastModified: datum('legal') },
    { url: `${baseUrl}/voorwaarden`, lastModified: datum('legal') },
    { url: `${baseUrl}/locaties`, lastModified: datum('locaties') },
  ]

  /* Kennisbank: elk artikel met zijn eigen datum, dezelfde die in de
     structured data van het artikel staat. Het overzicht krijgt de datum
     van het laatst bijgewerkte artikel. */
  const kennisbankPages: MetadataRoute.Sitemap = articles.map(article => ({
    url: `${baseUrl}/kennisbank/${article.slug}`,
    lastModified: new Date(article.dateModified),
  }))

  const laatsteArtikel = articles
    .map(article => article.dateModified)
    .sort()
    .at(-1)

  const kennisbankIndex: MetadataRoute.Sitemap = laatsteArtikel
    ? [{ url: `${baseUrl}/kennisbank`, lastModified: new Date(laatsteArtikel) }]
    : []

  // Regio-hubs: tussenlaag tussen /locaties en de gemeentepagina's
  const regionPages: MetadataRoute.Sitemap = regionSlugs.map(slug => ({
    url: `${baseUrl}/regio/${slug}`,
    lastModified: datum('regions'),
  }))

  // Dienstpagina's
  const servicePages: MetadataRoute.Sitemap = services.map(service => ({
    url: `${baseUrl}/diensten/${service}`,
    lastModified: datum('services'),
  }))

  // Stadspagina's, student aan huis
  const studentCityPages: MetadataRoute.Sitemap = citySlugs.map(city => ({
    url: `${baseUrl}/student-aan-huis-${city}`,
    lastModified: datum('cities'),
  }))

  // Stadspagina's, computerhulp aan huis
  const computerhulpCityPages: MetadataRoute.Sitemap = citySlugs.map(city => ({
    url: `${baseUrl}/computerhulp-aan-huis-${city}`,
    lastModified: datum('cities'),
  }))

  return [
    ...basePages,
    ...kennisbankIndex,
    ...regionPages,
    ...servicePages,
    ...kennisbankPages,
    ...studentCityPages,
    ...computerhulpCityPages,
  ]
}
